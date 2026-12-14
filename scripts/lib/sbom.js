const randomUUID = require('crypto').randomUUID;
const path = require('path');
const fse = require('fs-extra');

/**
 * Third-party code copied into `src/` instead of installed.
 * Code from `node_modules` is found by itself. Keep this list up to date when one of them changes,
 * and the third-party part of each package NOTICE with it.
 */
const components = {
  preact: {
    type: 'library',
    name: 'preact',
    version: '10.5.13',
    purl: 'pkg:npm/preact@10.5.13',
    license: 'MIT',
    url: 'https://github.com/preactjs/preact',
    pedigree: { notes: 'Copy of Preact 10.5.13 with Mobiscroll changes' },
  },
  ionicons: { type: 'file', name: 'Ionicons', license: 'MIT', url: 'https://ionic.io/ionicons' },
  material: { type: 'file', name: 'Material Icons', license: 'Apache-2.0', url: 'https://fonts.google.com/icons' },
  fluent: { type: 'file', name: 'Fluent UI System Icons', license: 'MIT', url: 'https://github.com/microsoft/fluentui-system-icons' },
  icomoon: { type: 'file', name: 'IcoMoon Free', license: 'CC-BY-4.0', url: 'https://icomoon.io/#icons-icomoon' },
  linecons: { type: 'file', name: 'Linecons Free', license: 'CC-BY-SA-3.0', url: 'https://designmodo.com/linecons-free/' },
  fontawesome: { type: 'file', name: 'Font Awesome Free', license: 'CC-BY-4.0', url: 'https://github.com/FortAwesome/Font-Awesome' },
  meteocons: {
    type: 'file',
    name: 'Meteocons',
    licenseName: 'Free, no license specified',
    url: 'https://demo.alessioatzeni.com/meteocons/',
  },
};

/** Source paths (relative to the copied `src/`) of the components above */
const sources = [
  ['preact/lib/', ['preact']],
  ['icons/ionicons/', ['ionicons']],
  ['icons/material/', ['material']],
  ['icons/windows/', ['fluent']],
  // The icon font
  ['core/icons.scss', ['icomoon', 'linecons', 'fontawesome', 'material', 'meteocons', 'ionicons']],
];

/** The module ids of the bundled chunks */
const bundledFiles = new Set();

/** Rollup plugin: collects the module ids for the SBOM */
const sbomFiles = {
  name: 'sbom-files',
  generateBundle(opts, bundle) {
    for (const chunk of Object.values(bundle)) {
      (chunk.moduleIds || []).forEach((id) => bundledFiles.add(id));
    }
  },
};

const toPurl = (name, version) => `pkg:npm/${name.replace('@', '%40')}@${version}`;

function toLicenses(id, name) {
  return id ? [/^[\w.+-]+$/.test(id) ? { license: { id } } : { expression: id }] : name ? [{ license: { name } }] : undefined;
}

function toComponent(c) {
  return {
    type: c.type,
    'bom-ref': c.purl || c.name,
    name: c.name,
    version: c.version,
    purl: c.purl,
    licenses: toLicenses(c.license, c.licenseName),
    externalReferences: c.url ? [{ type: 'website', url: c.url }] : undefined,
    pedigree: c.pedigree,
  };
}

/** The installed package a file belongs to, or undefined if it is not under node_modules */
function installedPackage(file) {
  const match = /.*\/node_modules\/(@[^/]+\/)?[^/]+\//.exec(file);
  if (match) {
    const pkg = fse.readJsonSync(match[0] + 'package.json');
    if (!pkg.version || !pkg.license) {
      throw new Error(`SBOM: no version or license in ${match[0]}package.json`);
    }
    return { type: 'library', name: pkg.name, version: pkg.version, purl: toPurl(pkg.name, pkg.version), license: pkg.license };
  }
}

/**
 * Writes `<pkgDir>/dist/sbom.cdx.json` (CycloneDX 1.6) from the bundled modules and the loaded SCSS files.
 * Fails on a third-party file it can't name, so bundled code can't go unlisted.
 * @param srcDir The folder the bundled sources were copied to
 * @param pkgDir The package folder, with the package.json
 * @param scssFiles The SCSS files the SCSS bundle plugin loaded
 */
function writeSbom(srcDir, pkgDir, scssFiles) {
  const src = path.resolve(srcDir).replace(/\\/g, '/') + '/';
  const found = new Map();
  for (const id of [...bundledFiles, ...scssFiles]) {
    const file = id.replace(/\\/g, '/');
    const pkg = installedPackage(file);
    if (pkg) {
      found.set(pkg.purl, pkg);
    } else if (file.startsWith(src)) {
      const rel = file.slice(src.length);
      const keys = sources.filter(([prefix]) => rel.startsWith(prefix)).flatMap(([, names]) => names);
      if (!keys.length && rel.startsWith('icons/')) {
        throw new Error(`SBOM: unlisted icons in ${rel}, add them to scripts/lib/sbom.js`);
      }
      keys.forEach((key) => found.set(key, components[key]));
    } else {
      throw new Error(`SBOM: unknown file outside the sources and node_modules: ${id}`);
    }
  }

  const pkg = fse.readJsonSync(`${pkgDir}/package.json`);
  const purl = toPurl(pkg.name, pkg.version);
  const list = [...found.values()].map(toComponent).sort((a, b) => a.name.localeCompare(b.name));
  const sbom = {
    bomFormat: 'CycloneDX',
    specVersion: '1.6',
    serialNumber: `urn:uuid:${randomUUID()}`,
    version: 1,
    metadata: {
      timestamp: new Date().toISOString(),
      supplier: { name: pkg.author.name, url: [pkg.author.url] },
      component: { type: 'library', 'bom-ref': purl, name: pkg.name, version: pkg.version, purl, licenses: toLicenses(pkg.license) },
    },
    components: list,
    dependencies: [{ ref: purl, dependsOn: list.map((c) => c['bom-ref']) }],
  };
  fse.outputJsonSync(`${pkgDir}/dist/sbom.cdx.json`, sbom, { spaces: 2 });
}

module.exports = { sbomFiles, writeSbom };
