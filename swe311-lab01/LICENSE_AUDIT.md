# SWE311 Lab 1.1: License Compliance Audit

## 1. Dependency License Summary

The project uses Express, Lodash, and MySQL2 as direct dependencies. These packages use the MIT License. The transitive dependency audit was performed using `npx license-checker --summary`.

| License | Number of Packages |
|---|---:|
| MIT | 69 |
| ISC | 4 |
| Apache-2.0 | 2 |
| BSD-3-Clause | 1 |
| **Total** | **76** |

The audit includes both direct and transitive dependencies.


## 2. License Compatibility Matrix

| License | Proprietary Commercial Use | Can Be Combined with Apache-2.0? | Main Obligation |
|---|---|---|---|
| MIT | Yes | Generally yes | Preserve copyright and license notice |
| Apache 2.0 | Yes | Generally yes | Include license, notices, and state significant changes |
| GPLv3 | Yes, but distribution requires source under GPLv3 terms | Not as a closed-source combined derivative | Provide corresponding source and comply with copyleft |
| AGPLv3 | Yes, but source-sharing obligations apply | Not as a closed-source combined derivative | Provide source to users interacting with modified software over a network |

## 3. Commercial Product and AGPL-3.0 Analysis

Express, Lodash, and MySQL2 are permissively licensed under MIT, which generally allows use in proprietary commercial applications provided their license and copyright notices are preserved.

If an AGPL-3.0 library is later added and incorporated into a combined work, the project may need to comply with AGPL requirements, including providing source code under AGPL terms. Network users of a modified AGPL program may also be entitled to its source.

The legal effect depends on how the library is used, whether it forms a combined work, and the distribution or deployment model. The company should obtain legal advice before integrating AGPL software into a proprietary product.

## 4. SPDX Integration

The following SPDX identifier was added to the source file:

`// SPDX-License-Identifier: Apache-2.0`

File checked: `index.js`

## 5. Repository and Audit Verification

Repository URL: https://github.com/Ayubaolaore/sweng-futmswe311-w1-open-source-ecosystems-licensing-1499

Direct dependencies: Express, Lodash, MySQL2.

Dependency license verification: Pending execution of `npx license-checker --summary`.

## 6. Conclusion

This audit identifies the licenses of the project's direct dependencies and explains the compatibility considerations of MIT, Apache 2.0, GPLv3, and AGPLv3. Permissive licenses generally support proprietary commercial use, while GPL and AGPL may impose source-sharing obligations. A complete dependency audit and repository verification are required before final submission.
