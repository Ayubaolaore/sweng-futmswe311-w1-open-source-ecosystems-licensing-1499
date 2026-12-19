# Written Answers

## Exercise 1.1: License Compliance Audit & SPDX Integration

### 1. Dependency License Audit

The project uses Express, Lodash, and MySQL2. The license checker reported the following licenses across the installed dependency tree:

| License | Number of Packages |
|---|---:|
| MIT | 69 |
| ISC | 4 |
| Apache-2.0 | 2 |
| BSD-3-Clause | 1 |
| Total | 76 |

These licenses are generally permissive and allow reuse under conditions such as preserving copyright and license notices. The audit includes direct and transitive dependencies.

### 2. License Compatibility Analysis

| License | Main Requirement | Compatibility with Proprietary Software |
|---|---|---|
| MIT | Preserve copyright and license notice | Generally compatible |
| Apache-2.0 | Preserve license and applicable notices; includes express patent terms | Generally compatible |
| GPLv3 | Distributed covered or derivative software must comply with GPL terms, including source availability | May conflict with proprietary closed-source distribution |
| AGPLv3 | Includes GPL-like copyleft requirements and additional source-sharing obligations for modified versions used over a network | May conflict with closed-source commercial services |

MIT and Apache-2.0 are permissive licenses that generally allow use in proprietary products if their conditions are followed. GPLv3 and AGPLv3 impose stronger copyleft obligations that may affect proprietary distribution and architecture.

### 3. Legal and Architectural Implications of Adding an AGPL-3.0 Library

Adding an AGPL-3.0 library to a proprietary commercial product requires careful legal review. If the product modifies and uses the AGPL software, the license may require the corresponding source code to be offered to users under AGPL terms. The AGPL also addresses users interacting with modified software over a network.

Architecturally, the company may need to isolate the AGPL component, review how it communicates with the rest of the system, and assess whether the combined product can comply with the license. The company should consult legal counsel before integrating it into a closed-source product.

### 4. Comparison of GPLv3 and AGPLv3

GPLv3 mainly requires source-code availability and license compliance when covered software is distributed. AGPLv3 adds a network-use provision that can require modified software's source code to be offered to users interacting with it remotely.

Therefore, AGPLv3 can create additional obligations for software delivered as a web service, even when the software is not distributed as a downloadable product.

### 5. SPDX Integration

The project uses the following SPDX identifier in its JavaScript source file:

```javascript
// SPDX-License-Identifier: Apache-2.0
```

The identifier clearly declares the source file's license and makes license identification easier for automated compliance tools.

### 6. Conclusion

The license audit identified permissive licenses among the installed dependencies. The project includes an Apache-2.0 LICENSE file, a NOTICE file, and SPDX license information. License compliance should be checked regularly, especially when adding dependencies with stronger copyleft obligations such as GPLv3 or AGPLv3.
