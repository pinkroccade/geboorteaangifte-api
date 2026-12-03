// Genereert docs/datamodel.md uit het OpenAPI-schema (bron van waarheid) en een sjabloon.
// Gebruik: node scripts/genereer-datamodel.mjs <oas.json> <sjabloon.md> <uitvoer.md>
// <oas.json> komt uit `redocly bundle geboorteaangifte-openapi.yaml --ext json`.
import { readFileSync, writeFileSync } from 'node:fs';

const [oasPad, sjabloonPad, uitvoerPad] = process.argv.slice(2);
if (!oasPad || !sjabloonPad || !uitvoerPad) {
  console.error('Gebruik: node genereer-datamodel.mjs <oas.json> <sjabloon.md> <uitvoer.md>');
  process.exit(2);
}

const oas = JSON.parse(readFileSync(oasPad, 'utf8'));
const schemas = oas.components.schemas;
const WORTEL = 'Artsenverklaring';
const NIET_TONEN = new Set(['Probleem', 'ZoekVerzoek', 'ZoekResultaat']);

const refNaam = (ref) => ref.split('/').pop();
const esc = (t) => String(t ?? '').replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ').trim();
const isObject = (s) => s && s.type === 'object' && s.properties;

// Los een property op tot { schema, refNaam }.
function los(prop) {
  if (prop.$ref) {
    const naam = refNaam(prop.$ref);
    return { naam, schema: schemas[naam], prop: { ...schemas[naam], ...prop } };
  }
  return { naam: null, schema: prop, prop };
}

function typeTekst(prop) {
  const { naam, schema } = los(prop);
  if (isObject(schema)) return `[${naam}](#${naam.toLowerCase()})`;
  const s = schema;
  let t = s.type ?? 'object';
  if (s.enum) t += `, ${s.enum.join(' / ')}`;
  else if (s.format) t += ` (${s.format})`;
  if (naam) t += ` (${naam})`;
  const grenzen = [];
  if (s.minLength !== undefined || s.maxLength !== undefined) {
    grenzen.push(`${s.minLength ?? 0}–${s.maxLength ?? '∞'} tekens`);
  }
  if (s.minimum !== undefined || s.maximum !== undefined) grenzen.push(`${s.minimum ?? ''}–${s.maximum ?? ''}`);
  if (s.pattern) grenzen.push(`\`${s.pattern}\``);
  return esc(t + (grenzen.length ? `; ${grenzen.join('; ')}` : ''));
}

function brpTekst(prop) {
  if (prop['x-geen-brp-equivalent'] === true) return '**geen BRP-equivalent**';
  if (!prop['x-brp-rubriek']) return '';
  const r = `\`${prop['x-brp-rubriek']}\``;
  return prop['x-verificatie'] ? `${r} ⚠ ${esc(prop['x-verificatie'])}` : r;
}

function bronTekst(prop) {
  const delen = [prop['x-wet-artikel'], prop['x-bron']].filter(Boolean);
  if (delen.length) return delen.map(esc).join('; ');
  if (prop['x-brp-rubriek']) return 'LO BRP 2026.Q3';
  return '';
}

const objecten = Object.entries(schemas).filter(([n, s]) => !NIET_TONEN.has(n) && isObject(s));

// Mermaid classDiagram
function diagram() {
  const regels = ['```mermaid', 'classDiagram'];
  for (const [naam, s] of objecten) {
    regels.push(`  class ${naam} {`);
    for (const [veld, p] of Object.entries(s.properties)) {
      const { naam: n, schema } = los(p);
      if (isObject(schema)) continue;
      const t = schema.enum ? 'enum' : schema.format === 'date-time' ? 'datetime' : (schema.format ?? schema.type);
      regels.push(`    ${t} ${veld}`);
      void n;
    }
    regels.push('  }');
  }
  for (const [naam, s] of objecten) {
    for (const [veld, p] of Object.entries(s.properties)) {
      const { naam: n, schema } = los(p);
      if (!isObject(schema)) continue;
      const verplicht = (s.required ?? []).includes(veld);
      regels.push(`  ${naam} *-- "${verplicht ? '1' : '0..1'}" ${n} : ${veld}`);
    }
  }
  regels.push('```');
  return regels.join('\n');
}

function tabellen() {
  const uit = [];
  for (const [naam, s] of objecten) {
    uit.push(`### ${naam}\n`);
    if (s.description) uit.push(`${esc(s.description)}\n`);
    uit.push('| Veld | Type | Verplicht | BRP-rubriek | Bron | Waarom |');
    uit.push('|---|---|---|---|---|---|');
    for (const [veld, p] of Object.entries(s.properties)) {
      const { prop } = los(p);
      const verplicht = (s.required ?? []).includes(veld) ? 'ja' : 'nee';
      const beschrijving = p.description ? `${esc(p.description)} ` : '';
      uit.push(
        `| \`${veld}\` | ${typeTekst(p)} | ${verplicht} | ${brpTekst(prop)} | ${bronTekst(prop)} | ${beschrijving}${esc(prop['x-waarom'])} |`,
      );
    }
    uit.push('');
  }
  return uit.join('\n');
}

// Platte claimnamen: padsegmenten verbonden met een underscore.
function claims() {
  const rijen = [];
  const loop = (schema, pad) => {
    for (const [veld, p] of Object.entries(schema.properties)) {
      const { schema: sub, prop } = los(p);
      const nieuw = [...pad, veld];
      if (isObject(sub)) loop(sub, nieuw);
      else rijen.push(`| \`${nieuw.join('.')}\` | \`${nieuw.join('_')}\` | ${typeTekst(p)} |`);
      void prop;
    }
  };
  loop(schemas[WORTEL], []);
  return ['| Veldpad | Claimnaam | Type |', '|---|---|---|', ...rijen].join('\n');
}

let uit = readFileSync(sjabloonPad, 'utf8');
uit = uit
  .replace('{{VERSIE}}', () => oas.info.version)
  .replace('{{DIAGRAM}}', () => diagram())
  .replace('{{TABELLEN}}', () => tabellen())
  .replace('{{CLAIMS}}', () => claims());
writeFileSync(uitvoerPad, uit.replace(/\r\n/g, '\n'));
