# Giai đoạn 1 — Snapshot artifacts

Bằng chứng hạ tầng và tooling, không phải test cases HW06. Raw JSON/HTML Newman được lưu riêng tại evidence/environment. Source SUT và các review trước giữ nguyên.

<a id="a14"></a>
## A14

### .gitignore

````text
**/node_modules/
/.local/
/tmp/
**/__pycache__/
*.py[cod]
.env
.env.*
!.env.example
/audit-evidence/backups/
/audit-evidence/watch-status.json
/audit-evidence/watcher.log
/audit-evidence/.sync.lock
/audit-evidence/pending-transaction.json
*.tmp

````

### .gitattributes

````text
# Source and evidence manifests use byte-level hashes. Preserve bytes on checkout.
* -text

````

### .gitmodules

````text
[submodule "eshop-sut"]
	path = eshop-sut
	url = https://github.com/ttbhanh/eshop-sut.git

````

### package.json

````text
{
  "name": "hw06-api-testing",
  "version": "1.0.0",
  "private": true,
  "description": "HW06 test tooling; the supplied EShop SUT remains unchanged",
  "engines": { "node": ">=24 <25" },
  "scripts": {
    "env:prepare": "node tools/api-environment.mjs prepare",
    "env:install": "npm ci --prefix .local/sut/backend",
    "env:start": "node tools/api-environment.mjs start",
    "env:status": "node tools/api-environment.mjs status",
    "env:verify": "node tools/verify-environment.mjs",
    "env:fixtures": "node tools/api-environment.mjs fixtures",
    "env:smoke": "node tools/api-environment.mjs smoke",
    "env:stop": "node tools/api-environment.mjs stop",
    "env:reset": "node tools/api-environment.mjs reset",
    "env:verify-source": "node tools/api-environment.mjs verify-source"
  },
  "devDependencies": {
    "newman": "6.2.3",
    "newman-reporter-htmlextra": "1.23.1"
  }
}

````

### package-lock.json

````text
{
  "name": "hw06-api-testing",
  "version": "1.0.0",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {
    "": {
      "name": "hw06-api-testing",
      "version": "1.0.0",
      "devDependencies": {
        "newman": "6.2.3",
        "newman-reporter-htmlextra": "1.23.1"
      },
      "engines": {
        "node": ">=24 <25"
      }
    },
    "node_modules/@budibase/handlebars-helpers": {
      "version": "0.13.1",
      "resolved": "https://registry.npmjs.org/@budibase/handlebars-helpers/-/handlebars-helpers-0.13.1.tgz",
      "integrity": "sha512-v4RbXhr3igvK3i2pj5cNltu/4NMxdPIzcUt/o0RoInhesNH1VSLRdweSFr6/Y34fsCR5jHZ6vltdcz2RgrTKgw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "get-object": "^0.2.0",
        "get-value": "^3.0.1",
        "handlebars": "^4.7.7",
        "handlebars-utils": "^1.0.6",
        "has-value": "^2.0.2",
        "html-tag": "^2.0.0",
        "is-glob": "^4.0.1",
        "kind-of": "^6.0.3",
        "micromatch": "^4.0.5",
        "relative": "^3.0.2",
        "striptags": "^3.1.1",
        "to-gfm-code-block": "^0.1.1",
        "uuid": "^9.0.1"
      },
      "engines": {
        "node": ">=10.12.0"
      }
    },
    "node_modules/@colors/colors": {
      "version": "1.5.0",
      "resolved": "https://registry.npmjs.org/@colors/colors/-/colors-1.5.0.tgz",
      "integrity": "sha512-ooWCrlZP11i8GImSjTHYHLkvFDP48nS4+204nGb1RiX/WXYHmJA2III9/e2DWVabCESdW7hBAEzHRqUn9OUVvQ==",
      "dev": true,
      "license": "MIT",
      "optional": true,
      "engines": {
        "node": ">=0.1.90"
      }
    },
    "node_modules/@faker-js/faker": {
      "version": "5.5.3",
      "resolved": "https://registry.npmjs.org/@faker-js/faker/-/faker-5.5.3.tgz",
      "integrity": "sha512-R11tGE6yIFwqpaIqcfkcg7AICXzFg14+5h5v0TfF/9+RMDL6jhzCy/pxHVOfbALGdtVYdt6JdR21tuxEgl34dw==",
      "deprecated": "Please update to a newer version.",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/@postman/form-data": {
      "version": "3.1.1",
      "resolved": "https://registry.npmjs.org/@postman/form-data/-/form-data-3.1.1.tgz",
      "integrity": "sha512-vjh8Q2a8S6UCm/KKs31XFJqEEgmbjBmpPNVV2eVav6905wyFAwaUOBGA1NPBI4ERH9MMZc6w0umFgM6WbEPMdg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "asynckit": "^0.4.0",
        "combined-stream": "^1.0.8",
        "mime-types": "^2.1.12"
      },
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/@postman/tough-cookie": {
      "version": "4.1.3-postman.1",
      "resolved": "https://registry.npmjs.org/@postman/tough-cookie/-/tough-cookie-4.1.3-postman.1.tgz",
      "integrity": "sha512-txpgUqZOnWYnUHZpHjkfb0IwVH4qJmyq77pPnJLlfhMtdCLMFTEeQHlzQiK906aaNCe4NEB5fGJHo9uzGbFMeA==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "psl": "^1.1.33",
        "punycode": "^2.1.1",
        "universalify": "^0.2.0",
        "url-parse": "^1.5.3"
      },
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/@postman/tunnel-agent": {
      "version": "0.6.8",
      "resolved": "https://registry.npmjs.org/@postman/tunnel-agent/-/tunnel-agent-0.6.8.tgz",
      "integrity": "sha512-2U42SmZW5G+suEcS++zB94sBWNO4qD4bvETGFRFDTqSpYl5ksfjcPqzYpgQgXgUmb6dfz+fAGbkcRamounGm0w==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "safe-buffer": "^5.0.1"
      },
      "engines": {
        "node": "*"
      }
    },
    "node_modules/agent-base": {
      "version": "7.1.4",
      "resolved": "https://registry.npmjs.org/agent-base/-/agent-base-7.1.4.tgz",
      "integrity": "sha512-MnA+YT8fwfJPgBx3m60MNqakm30XOkyIoH1y6huTQvC0PwZG7ki8NacLBcrPbNoo8vEZy7Jpuk7+jMO+CUovTQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 14"
      }
    },
    "node_modules/ajv": {
      "version": "6.15.0",
      "resolved": "https://registry.npmjs.org/ajv/-/ajv-6.15.0.tgz",
      "integrity": "sha512-fgFx7Hfoq60ytK2c7DhnF8jIvzYgOMxfugjLOSMHjLIPgenqa7S7oaagATUq99mV6IYvN2tRmC0wnTYX6iPbMw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "fast-deep-equal": "^3.1.1",
        "fast-json-stable-stringify": "^2.0.0",
        "json-schema-traverse": "^0.4.1",
        "uri-js": "^4.2.2"
      },
      "funding": {
        "type": "github",
        "url": "https://github.com/sponsors/epoberezkin"
      }
    },
    "node_modules/ansi-regex": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/ansi-regex/-/ansi-regex-5.0.1.tgz",
      "integrity": "sha512-quJQXlTSUGL2LH9SUXo8VwsY4soanhgo6LNSm84E1LBcE8s3O0wpdiRzyR9z/ZZJMlMWv37qOOb9pdJlMUEKFQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/ansi-styles": {
      "version": "4.3.0",
      "resolved": "https://registry.npmjs.org/ansi-styles/-/ansi-styles-4.3.0.tgz",
      "integrity": "sha512-zbB9rCJAT1rbjiVDb2hqKFHNYLxgtk8NURxZ3IZwD3F6NtxbXZQCnnSi1Lkx+IDohdPlFp222wVALIheZJQSEg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "color-convert": "^2.0.1"
      },
      "engines": {
        "node": ">=8"
      },
      "funding": {
        "url": "https://github.com/chalk/ansi-styles?sponsor=1"
      }
    },
    "node_modules/asn1": {
      "version": "0.2.6",
      "resolved": "https://registry.npmjs.org/asn1/-/asn1-0.2.6.tgz",
      "integrity": "sha512-ix/FxPn0MDjeyJ7i/yoHGFt/EX6LyNbxSEhPPXODPL+KB0VPk86UYfL0lMdy+KCnv+fmvIzySwaK5COwqVbWTQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "safer-buffer": "~2.1.0"
      }
    },
    "node_modules/assert-plus": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/assert-plus/-/assert-plus-1.0.0.tgz",
      "integrity": "sha512-NfJ4UzBCcQGLDlQq7nHxH+tv3kyZ0hHQqF5BO6J7tNJeP5do1llPr8dZ8zHonfhAu0PHAdMkSo+8o0wxg9lZWw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.8"
      }
    },
    "node_modules/async": {
      "version": "3.2.5",
      "resolved": "https://registry.npmjs.org/async/-/async-3.2.5.tgz",
      "integrity": "sha512-baNZyqaaLhyLVKm/DlvdW051MSgO6b8eVfIezl9E5PqWxFgzLm/wQntEW4zOytVburDEr0JlALEpdOFwvErLsg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/asynckit": {
      "version": "0.4.0",
      "resolved": "https://registry.npmjs.org/asynckit/-/asynckit-0.4.0.tgz",
      "integrity": "sha512-Oei9OH4tRh0YqU3GxhX79dM/mwVgvbZJaSNaRk+bshkj0S5cfHcgYakreBjrHwatXKbz+IoIdYLxrKim2MjW0Q==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/aws-sign2": {
      "version": "0.7.0",
      "resolved": "https://registry.npmjs.org/aws-sign2/-/aws-sign2-0.7.0.tgz",
      "integrity": "sha512-08kcGqnYf/YmjoRhfxyu+CLxBjUtHLXLXX/vUfx9l2LYzG3c1m61nrpyFUZI6zeS+Li/wWMMidD9KgrqtGq3mA==",
      "dev": true,
      "license": "Apache-2.0",
      "engines": {
        "node": "*"
      }
    },
    "node_modules/aws4": {
      "version": "1.13.2",
      "resolved": "https://registry.npmjs.org/aws4/-/aws4-1.13.2.tgz",
      "integrity": "sha512-lHe62zvbTB5eEABUVi/AwVh0ZKY9rMMDhmm+eeyuuUQbQ3+J+fONVQOZyj+DdrvD4BY33uYniyRJ4UJIaSKAfw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/base64-js": {
      "version": "1.5.1",
      "resolved": "https://registry.npmjs.org/base64-js/-/base64-js-1.5.1.tgz",
      "integrity": "sha512-AKpaYlHn8t4SVbOHCy+b5+KKgvR4vrsD8vbvrbiQJps7fKDTkjkDry6ji0rUJjC0kzbNePLwzxq8iypo41qeWA==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/feross"
        },
        {
          "type": "patreon",
          "url": "https://www.patreon.com/feross"
        },
        {
          "type": "consulting",
          "url": "https://feross.org/support"
        }
      ],
      "license": "MIT"
    },
    "node_modules/bcrypt-pbkdf": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/bcrypt-pbkdf/-/bcrypt-pbkdf-1.0.2.tgz",
      "integrity": "sha512-qeFIXtP4MSoi6NLqO12WfqARWWuCKi2Rn/9hJLEmtB5yTNr9DqFWkJRCf2qShWzPeAMRnOgCrq0sg/KLv5ES9w==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "tweetnacl": "^0.14.3"
      }
    },
    "node_modules/bluebird": {
      "version": "2.11.0",
      "resolved": "https://registry.npmjs.org/bluebird/-/bluebird-2.11.0.tgz",
      "integrity": "sha512-UfFSr22dmHPQqPP9XWHRhq+gWnHCYguQGkXQlbyPtW5qTnhFWA8/iXg765tH0cAjy7l/zPJ1aBTO0g5XgA7kvQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/braces": {
      "version": "3.0.3",
      "resolved": "https://registry.npmjs.org/braces/-/braces-3.0.3.tgz",
      "integrity": "sha512-yQbXgO/OSZVD2IsiLlro+7Hf6Q18EJrKSEsdoMzKePKXct3gvD8oLcOQdIzGupr5Fj+EDe8gO/lxc1BzfMpxvA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "fill-range": "^7.1.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/brotli": {
      "version": "1.3.3",
      "resolved": "https://registry.npmjs.org/brotli/-/brotli-1.3.3.tgz",
      "integrity": "sha512-oTKjJdShmDuGW94SyyaoQvAjf30dZaHnjJ8uAF+u2/vGJkJbJPJAT1gDiOJP5v1Zb6f9KEyW/1HpuaWIXtGHPg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "base64-js": "^1.1.2"
      }
    },
    "node_modules/call-bind-apply-helpers": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/call-bind-apply-helpers/-/call-bind-apply-helpers-1.0.2.tgz",
      "integrity": "sha512-Sp1ablJ0ivDkSzjcaJdxEunN5/XvksFJ2sMBFfq6x0ryhQV/2b/KwFe21cMpmHtPOSij8K99/wSfoEuTObmuMQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0",
        "function-bind": "^1.1.2"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/call-bound": {
      "version": "1.0.4",
      "resolved": "https://registry.npmjs.org/call-bound/-/call-bound-1.0.4.tgz",
      "integrity": "sha512-+ys997U96po4Kx/ABpBCqhA9EuxJaQWDQg7295H4hBphv3IZg0boBKuwYpt4YXp6MZ5AmZQnU/tyMTlRpaSejg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "call-bind-apply-helpers": "^1.0.2",
        "get-intrinsic": "^1.3.0"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/caseless": {
      "version": "0.12.0",
      "resolved": "https://registry.npmjs.org/caseless/-/caseless-0.12.0.tgz",
      "integrity": "sha512-4tYFyifaFfGacoiObjJegolkwSU4xQNGbVgUiNYVUxbQ2x2lUsFvY4hVgVzGiIe6WLOPqycWXA40l+PWsxthUw==",
      "dev": true,
      "license": "Apache-2.0"
    },
    "node_modules/chalk": {
      "version": "4.1.2",
      "resolved": "https://registry.npmjs.org/chalk/-/chalk-4.1.2.tgz",
      "integrity": "sha512-oKnbhFyRIXpUuez8iBMmyEa4nbj4IOQyuhc/wy9kY7/WVPcwIO9VA668Pu8RkO7+0G76SLROeyw9CpQ061i4mA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "ansi-styles": "^4.1.0",
        "supports-color": "^7.1.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/chalk/chalk?sponsor=1"
      }
    },
    "node_modules/chardet": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/chardet/-/chardet-2.0.0.tgz",
      "integrity": "sha512-xVgPpulCooDjY6zH4m9YW3jbkaBe3FKIAvF5sj5t7aBNsVl2ljIE+xwJ4iNgiDZHFQvNIpjdKdVOQvvk5ZfxbQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/charset": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/charset/-/charset-1.0.1.tgz",
      "integrity": "sha512-6dVyOOYjpfFcL1Y4qChrAoQLRHvj2ziyhcm0QJlhOcAhykL/k1kTUPbeo+87MNRTRdk2OIIsIXbuF3x2wi5EXg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=4.0.0"
      }
    },
    "node_modules/cli-progress": {
      "version": "3.12.0",
      "resolved": "https://registry.npmjs.org/cli-progress/-/cli-progress-3.12.0.tgz",
      "integrity": "sha512-tRkV3HJ1ASwm19THiiLIXLO7Im7wlTuKnvkYaTkyoAPefqjNg7W7DHKUlGRxy9vxDvbyCYQkQozvptuMkGCg8A==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "string-width": "^4.2.3"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/cli-table3": {
      "version": "0.6.5",
      "resolved": "https://registry.npmjs.org/cli-table3/-/cli-table3-0.6.5.tgz",
      "integrity": "sha512-+W/5efTR7y5HRD7gACw9yQjqMVvEMLBHmboM/kPWam+H+Hmyrgjh6YncVKK122YZkXrLudzTuAukUw9FnMf7IQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "string-width": "^4.2.0"
      },
      "engines": {
        "node": "10.* || >= 12.*"
      },
      "optionalDependencies": {
        "@colors/colors": "1.5.0"
      }
    },
    "node_modules/color-convert": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/color-convert/-/color-convert-2.0.1.tgz",
      "integrity": "sha512-RRECPsj7iu/xb5oKYcsFHSppFNnsj/52OVTRKb4zP5onXwVF3zVmmToNcOfGC+CRDpfK/U584fMg38ZHCaElKQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "color-name": "~1.1.4"
      },
      "engines": {
        "node": ">=7.0.0"
      }
    },
    "node_modules/color-name": {
      "version": "1.1.4",
      "resolved": "https://registry.npmjs.org/color-name/-/color-name-1.1.4.tgz",
      "integrity": "sha512-dOy+3AuW3a2wNbZHIuMZpTcgjGuLU/uBL/ubcZF9OXbDo8ff4O8yVp5Bf0efS8uEoYo5q4Fx7dY9OgQGXgAsQA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/colors": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/colors/-/colors-1.4.0.tgz",
      "integrity": "sha512-a+UqTh4kgZg/SlGvfbzDHpgRu7AAQOmmqRHJnxhRZICKFUT91brVhNNt58CMWU9PsBbv3PDCZUHbVxuDiH2mtA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.1.90"
      }
    },
    "node_modules/combined-stream": {
      "version": "1.0.8",
      "resolved": "https://registry.npmjs.org/combined-stream/-/combined-stream-1.0.8.tgz",
      "integrity": "sha512-FQN4MRfuJeHf7cBbBMJFXhKSDq+2kAArBlmRBvcvFE5BB1HZKXtSFASDhdlz9zOYwxh8lDdnvmMOe/+5cdoEdg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "delayed-stream": "~1.0.0"
      },
      "engines": {
        "node": ">= 0.8"
      }
    },
    "node_modules/commander": {
      "version": "11.1.0",
      "resolved": "https://registry.npmjs.org/commander/-/commander-11.1.0.tgz",
      "integrity": "sha512-yPVavfyCcRhmorC7rWlkHn15b4wDVgVmBA7kV4QVBsF7kv/9TKJAbAXVTxvTnwP8HHKjRCJDClKbciiYS7p0DQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=16"
      }
    },
    "node_modules/core-util-is": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/core-util-is/-/core-util-is-1.0.2.tgz",
      "integrity": "sha512-3lqz5YjWTYnW6dlDa5TLaTCcShfar1e40rmcJVwCBJC6mWlFuj0eCHIElmG1g5kyuJ/GD+8Wn4FFCcz4gJPfaQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/csv-parse": {
      "version": "4.16.3",
      "resolved": "https://registry.npmjs.org/csv-parse/-/csv-parse-4.16.3.tgz",
      "integrity": "sha512-cO1I/zmz4w2dcKHVvpCr7JVRu8/FymG5OEpmvsZYlccYolPBLoVGKUHgNoc4ZGkFeFlWGEDmMyBM+TTqRdW/wg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/dashdash": {
      "version": "1.14.1",
      "resolved": "https://registry.npmjs.org/dashdash/-/dashdash-1.14.1.tgz",
      "integrity": "sha512-jRFi8UDGo6j+odZiEpjazZaWqEal3w/basFjQHQEwVtZJGDpxbH1MeYluwCS8Xq5wmLJooDlMgvVarmWfGM44g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "assert-plus": "^1.0.0"
      },
      "engines": {
        "node": ">=0.10"
      }
    },
    "node_modules/debug": {
      "version": "4.4.3",
      "resolved": "https://registry.npmjs.org/debug/-/debug-4.4.3.tgz",
      "integrity": "sha512-RGwwWnwQvkVfavKVt22FGLw+xYSdzARwm0ru6DhTVA3umU5hZc28V3kO4stgYryrTlLpuvgI9GiijltAjNbcqA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "ms": "^2.1.3"
      },
      "engines": {
        "node": ">=6.0"
      },
      "peerDependenciesMeta": {
        "supports-color": {
          "optional": true
        }
      }
    },
    "node_modules/delayed-stream": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/delayed-stream/-/delayed-stream-1.0.0.tgz",
      "integrity": "sha512-ZySD7Nf91aLB0RxL4KGrKHBXl7Eds1DAmEdcoVawXnLD7SDhpNgtuII2aAkg7a7QS41jxPSZ17p4VdGnMHk3MQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.4.0"
      }
    },
    "node_modules/des.js": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/des.js/-/des.js-1.1.0.tgz",
      "integrity": "sha512-r17GxjhUCjSRy8aiJpr8/UadFIzMzJGexI3Nmz4ADi9LYSFx4gTBp80+NaX/YsXWWLhpZ7v/v/ubEc/bCNfKwg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "inherits": "^2.0.1",
        "minimalistic-assert": "^1.0.0"
      }
    },
    "node_modules/dunder-proto": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/dunder-proto/-/dunder-proto-1.0.1.tgz",
      "integrity": "sha512-KIN/nDJBQRcXw0MLVhZE9iQHmG68qAVIBg9CqmUYjmQIhgij9U5MFvrqkUL5FbtyyzZuOeOt0zdeRe4UY7ct+A==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "call-bind-apply-helpers": "^1.0.1",
        "es-errors": "^1.3.0",
        "gopd": "^1.2.0"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/ecc-jsbn": {
      "version": "0.1.2",
      "resolved": "https://registry.npmjs.org/ecc-jsbn/-/ecc-jsbn-0.1.2.tgz",
      "integrity": "sha512-eh9O+hwRHNbG4BLTjEl3nw044CkGm5X6LoaCf7LPp7UU8Qrt47JYNi6nPX8xjW97TKGKm1ouctg0QSpZe9qrnw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "jsbn": "~0.1.0",
        "safer-buffer": "^2.1.0"
      }
    },
    "node_modules/emoji-regex": {
      "version": "8.0.0",
      "resolved": "https://registry.npmjs.org/emoji-regex/-/emoji-regex-8.0.0.tgz",
      "integrity": "sha512-MSjYzcWNOA0ewAHpz0MxpYFvwg6yjy1NG3xteoqz644VCo/RPgnr1/GGt+ic3iJTzQ8Eu3TdM14SawnVUmGE6A==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/es-define-property": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/es-define-property/-/es-define-property-1.0.1.tgz",
      "integrity": "sha512-e3nRfgfUZ4rNGL232gUgX06QNyyez04KdjFrF+LTRoOXmrOgFKDg4BCdsjW8EnT69eqdYGmRpJwiPVYNrCaW3g==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/es-errors": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/es-errors/-/es-errors-1.3.0.tgz",
      "integrity": "sha512-Zf5H2Kxt2xjTvbJvP2ZWLEICxA6j+hAmMzIlypy4xcBg1vKVnx89Wy0GbS+kf5cwCVFFzdCFh2XSCFNULS6csw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/es-object-atoms": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/es-object-atoms/-/es-object-atoms-1.1.2.tgz",
      "integrity": "sha512-HWcBoN6NileqtSydK2FqHbS/LoDd2pqrnQHLyJzBj4kOp/ky2MWMN694xOfkK8/SnUsW2DH7EfyVlydKCsm1Zw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/extend": {
      "version": "3.0.2",
      "resolved": "https://registry.npmjs.org/extend/-/extend-3.0.2.tgz",
      "integrity": "sha512-fjquC59cD7CyW6urNXK0FBufkZcoiGG80wTuPujX590cB5Ttln20E2UB4S/WARVqhXffZl2LNgS+gQdPIIim/g==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/extsprintf": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/extsprintf/-/extsprintf-1.3.0.tgz",
      "integrity": "sha512-11Ndz7Nv+mvAC1j0ktTa7fAb0vLyGGX+rMHNBYQviQDGU0Hw7lhctJANqbPhu9nV9/izT/IntTgZ7Im/9LJs9g==",
      "dev": true,
      "engines": [
        "node >=0.6.0"
      ],
      "license": "MIT"
    },
    "node_modules/fast-deep-equal": {
      "version": "3.1.3",
      "resolved": "https://registry.npmjs.org/fast-deep-equal/-/fast-deep-equal-3.1.3.tgz",
      "integrity": "sha512-f3qQ9oQy9j2AhBe/H9VC91wLmKBCCU/gDOnKNAYG5hswO7BLKj09Hc5HYNz9cGI++xlpDCIgDaitVs03ATR84Q==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/fast-json-stable-stringify": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/fast-json-stable-stringify/-/fast-json-stable-stringify-2.1.0.tgz",
      "integrity": "sha512-lhd/wF+Lk98HZoTCtlVraHtfh5XYijIjalXck7saUtuanSDyLMxnHhSXEDJqHxD7msR8D0uCmqlkwjCV8xvwHw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/file-type": {
      "version": "3.9.0",
      "resolved": "https://registry.npmjs.org/file-type/-/file-type-3.9.0.tgz",
      "integrity": "sha512-RLoqTXE8/vPmMuTI88DAzhMYC99I8BWv7zYP4A1puo5HIjEJ5EX48ighy4ZyKMG9EDXxBgW6e++cn7d1xuFghA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/filesize": {
      "version": "10.1.4",
      "resolved": "https://registry.npmjs.org/filesize/-/filesize-10.1.4.tgz",
      "integrity": "sha512-ryBwPIIeErmxgPnm6cbESAzXjuEFubs+yKYLBZvg3CaiNcmkJChoOGcBSrZ6IwkMwPABwPpVXE6IlNdGJJrvEg==",
      "dev": true,
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">= 10.4.0"
      }
    },
    "node_modules/fill-range": {
      "version": "7.1.1",
      "resolved": "https://registry.npmjs.org/fill-range/-/fill-range-7.1.1.tgz",
      "integrity": "sha512-YsGpe3WHLK8ZYi4tWDg2Jy3ebRz2rXowDxnld4bkQB00cc/1Zw9AWnC0i9ztDJitivtQvaI9KaLyKrc+hBW0yg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "to-regex-range": "^5.0.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/flatted": {
      "version": "3.2.6",
      "resolved": "https://registry.npmjs.org/flatted/-/flatted-3.2.6.tgz",
      "integrity": "sha512-0sQoMh9s0BYsm+12Huy/rkKxVu4R1+r96YX5cG44rHV0pQ6iC3Q+mkoMFaGWObMFYQxCVT+ssG1ksneA2MI9KQ==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/forever-agent": {
      "version": "0.6.1",
      "resolved": "https://registry.npmjs.org/forever-agent/-/forever-agent-0.6.1.tgz",
      "integrity": "sha512-j0KLYPhm6zeac4lz3oJ3o65qvgQCcPubiyotZrXqEaG4hNagNYO8qdlUrX5vwqv9ohqeT/Z3j6+yW067yWWdUw==",
      "dev": true,
      "license": "Apache-2.0",
      "engines": {
        "node": "*"
      }
    },
    "node_modules/function-bind": {
      "version": "1.1.2",
      "resolved": "https://registry.npmjs.org/function-bind/-/function-bind-1.1.2.tgz",
      "integrity": "sha512-7XHNxH7qX9xG5mIwxkhumTox/MIRNcOgDrxWsMt2pAr23WHp6MrRlN7FBSFpCpr+oVO0F744iUgR82nJMfG2SA==",
      "dev": true,
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/get-intrinsic": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/get-intrinsic/-/get-intrinsic-1.3.0.tgz",
      "integrity": "sha512-9fSjSaos/fRIVIp+xSJlE6lfwhES7LNtKaCBIamHsjr2na1BiABJPo0mOjjz8GJDURarmCPGqaiVg5mfjb98CQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "call-bind-apply-helpers": "^1.0.2",
        "es-define-property": "^1.0.1",
        "es-errors": "^1.3.0",
        "es-object-atoms": "^1.1.1",
        "function-bind": "^1.1.2",
        "get-proto": "^1.0.1",
        "gopd": "^1.2.0",
        "has-symbols": "^1.1.0",
        "hasown": "^2.0.2",
        "math-intrinsics": "^1.1.0"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/get-object": {
      "version": "0.2.0",
      "resolved": "https://registry.npmjs.org/get-object/-/get-object-0.2.0.tgz",
      "integrity": "sha512-7P6y6k6EzEFmO/XyUyFlXm1YLJy9xeA1x/grNV8276abX5GuwUtYgKFkRFkLixw4hf4Pz9q2vgv/8Ar42R0HuQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "is-number": "^2.0.2",
        "isobject": "^0.2.0"
      },
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/get-proto": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/get-proto/-/get-proto-1.0.1.tgz",
      "integrity": "sha512-sTSfBjoXBp89JvIKIefqw7U2CCebsc74kiY6awiGogKtoSGbgjYE/G/+l9sF3MWFPNc9IcoOC4ODfKHfxFmp0g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "dunder-proto": "^1.0.1",
        "es-object-atoms": "^1.0.0"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/get-value": {
      "version": "3.0.1",
      "resolved": "https://registry.npmjs.org/get-value/-/get-value-3.0.1.tgz",
      "integrity": "sha512-mKZj9JLQrwMBtj5wxi6MH8Z5eSKaERpAwjg43dPtlGI1ZVEgH/qC7T8/6R2OBSUA+zzHBZgICsVJaEIV2tKTDA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "isobject": "^3.0.1"
      },
      "engines": {
        "node": ">=6.0"
      }
    },
    "node_modules/get-value/node_modules/isobject": {
      "version": "3.0.1",
      "resolved": "https://registry.npmjs.org/isobject/-/isobject-3.0.1.tgz",
      "integrity": "sha512-WhB9zCku7EGTj/HQQRz5aUQEUeoQZH2bWcltRErOpymJ4boYE6wL9Tbr23krRPSZ+C5zqNSrSw+Cc7sZZ4b7vg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/getpass": {
      "version": "0.1.7",
      "resolved": "https://registry.npmjs.org/getpass/-/getpass-0.1.7.tgz",
      "integrity": "sha512-0fzj9JxOLfJ+XGLhR8ze3unN0KZCgZwiSSDz168VERjK8Wl8kVSdcu2kspd4s4wtAa1y/qrVRiAA0WclVsu0ng==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "assert-plus": "^1.0.0"
      }
    },
    "node_modules/gopd": {
      "version": "1.2.0",
      "resolved": "https://registry.npmjs.org/gopd/-/gopd-1.2.0.tgz",
      "integrity": "sha512-ZUKRh6/kUFoAiTAtTYPZJ3hw9wNxx+BIBOijnlG9PnrJsCcSjs1wyyD6vJpaYtgnzDrKYRSqf3OO6Rfa93xsRg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/handlebars": {
      "version": "4.7.7",
      "resolved": "https://registry.npmjs.org/handlebars/-/handlebars-4.7.7.tgz",
      "integrity": "sha512-aAcXm5OAfE/8IXkcZvCepKU3VzW1/39Fb5ZuqMtgI/hT8X2YgoMvBY5dLhq/cpOvw7Lk1nK/UF71aLG/ZnVYRA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "minimist": "^1.2.5",
        "neo-async": "^2.6.0",
        "source-map": "^0.6.1",
        "wordwrap": "^1.0.0"
      },
      "bin": {
        "handlebars": "bin/handlebars"
      },
      "engines": {
        "node": ">=0.4.7"
      },
      "optionalDependencies": {
        "uglify-js": "^3.1.4"
      }
    },
    "node_modules/handlebars-utils": {
      "version": "1.0.6",
      "resolved": "https://registry.npmjs.org/handlebars-utils/-/handlebars-utils-1.0.6.tgz",
      "integrity": "sha512-d5mmoQXdeEqSKMtQQZ9WkiUcO1E3tPbWxluCK9hVgIDPzQa9WsKo3Lbe/sGflTe7TomHEeZaOgwIkyIr1kfzkw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "kind-of": "^6.0.0",
        "typeof-article": "^0.1.1"
      },
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/har-schema": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/har-schema/-/har-schema-2.0.0.tgz",
      "integrity": "sha512-Oqluz6zhGX8cyRaTQlFMPw80bSJVG2x/cFb8ZPhUILGgHka9SsokCCOQgpveePerqidZOrT14ipqfJb7ILcW5Q==",
      "dev": true,
      "license": "ISC",
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/har-validator": {
      "version": "5.1.5",
      "resolved": "https://registry.npmjs.org/har-validator/-/har-validator-5.1.5.tgz",
      "integrity": "sha512-nmT2T0lljbxdQZfspsno9hgrG3Uir6Ks5afism62poxqBM6sDnMEuPmzTq8XN0OEwqKLLdh1jQI3qyE66Nzb3w==",
      "deprecated": "this library is no longer supported",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "ajv": "^6.12.3",
        "har-schema": "^2.0.0"
      },
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/has-flag": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/has-flag/-/has-flag-4.0.0.tgz",
      "integrity": "sha512-EykJT/Q1KjTWctppgIAgfSO0tKVuZUjhgMr17kqTumMl6Afv3EISleU7qZUzoXDFTAHTDC4NOoG/ZxU3EvlMPQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/has-symbols": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/has-symbols/-/has-symbols-1.1.0.tgz",
      "integrity": "sha512-1cDNdwJ2Jaohmb3sg4OmKaMBwuC48sYni5HUw2DvsC8LjGTLK9h+eb1X6RyuOHe4hT0ULCW68iomhjUoKUqlPQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/has-value": {
      "version": "2.0.2",
      "resolved": "https://registry.npmjs.org/has-value/-/has-value-2.0.2.tgz",
      "integrity": "sha512-ybKOlcRsK2MqrM3Hmz/lQxXHZ6ejzSPzpNabKB45jb5qDgJvKPa3SdapTsTLwEb9WltgWpOmNax7i+DzNOk4TA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "get-value": "^3.0.0",
        "has-values": "^2.0.1"
      },
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/has-values": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/has-values/-/has-values-2.0.1.tgz",
      "integrity": "sha512-+QdH3jOmq9P8GfdjFg0eJudqx1FqU62NQJ4P16rOEHeRdl7ckgwn6uqQjzYE0ZoHVV/e5E2esuJ5Gl5+HUW19w==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "kind-of": "^6.0.2"
      },
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/hasown": {
      "version": "2.0.4",
      "resolved": "https://registry.npmjs.org/hasown/-/hasown-2.0.4.tgz",
      "integrity": "sha512-T2UbfbBEF32wiepXIsMlTW9+dDYC6wMh/t/vYA4tuOMKqWz/n3vr1NFSxQiyP+zk2mXsoMA/i/7qV6LKut1t1A==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "function-bind": "^1.1.2"
      },
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/html-tag": {
      "version": "2.0.0",
      "resolved": "https://registry.npmjs.org/html-tag/-/html-tag-2.0.0.tgz",
      "integrity": "sha512-XxzooSo6oBoxBEUazgjdXj7VwTn/iSTSZzTYKzYY6I916tkaYzypHxy+pbVU1h+0UQ9JlVf5XkNQyxOAiiQO1g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "is-self-closing": "^1.0.1",
        "kind-of": "^6.0.0"
      },
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/http-reasons": {
      "version": "0.1.0",
      "resolved": "https://registry.npmjs.org/http-reasons/-/http-reasons-0.1.0.tgz",
      "integrity": "sha512-P6kYh0lKZ+y29T2Gqz+RlC9WBLhKe8kDmcJ+A+611jFfxdPsbMRQ5aNmFRM3lENqFkK+HTTL+tlQviAiv0AbLQ==",
      "dev": true,
      "license": "Apache-2.0"
    },
    "node_modules/http-signature": {
      "version": "1.4.0",
      "resolved": "https://registry.npmjs.org/http-signature/-/http-signature-1.4.0.tgz",
      "integrity": "sha512-G5akfn7eKbpDN+8nPS/cb57YeA1jLTVxjpCj7tmm3QKPdyDy7T+qSC40e9ptydSWvkwjSXw1VbkpyEm39ukeAg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "assert-plus": "^1.0.0",
        "jsprim": "^2.0.2",
        "sshpk": "^1.18.0"
      },
      "engines": {
        "node": ">=0.10"
      }
    },
    "node_modules/httpntlm": {
      "version": "1.8.13",
      "resolved": "https://registry.npmjs.org/httpntlm/-/httpntlm-1.8.13.tgz",
      "integrity": "sha512-2F2FDPiWT4rewPzNMg3uPhNkP3NExENlUGADRUDPQvuftuUTGW98nLZtGemCIW3G40VhWZYgkIDcQFAwZ3mf2Q==",
      "dev": true,
      "funding": [
        {
          "type": "paypal",
          "url": "https://www.paypal.com/donate/?hosted_button_id=2CKNJLZJBW8ZC"
        },
        {
          "type": "buymeacoffee",
          "url": "https://www.buymeacoffee.com/samdecrock"
        }
      ],
      "dependencies": {
        "des.js": "^1.0.1",
        "httpreq": ">=0.4.22",
        "js-md4": "^0.3.2",
        "underscore": "~1.12.1"
      },
      "engines": {
        "node": ">=10.4.0"
      }
    },
    "node_modules/httpreq": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/httpreq/-/httpreq-1.1.1.tgz",
      "integrity": "sha512-uhSZLPPD2VXXOSN8Cni3kIsoFHaU2pT/nySEU/fHr/ePbqHYr0jeiQRmUKLEirC09SFPsdMoA7LU7UXMd/w0Kw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 6.15.1"
      }
    },
    "node_modules/iconv-lite": {
      "version": "0.6.3",
      "resolved": "https://registry.npmjs.org/iconv-lite/-/iconv-lite-0.6.3.tgz",
      "integrity": "sha512-4fCk79wshMdzMp2rH06qWrJE4iolqLhCUH+OiuIgU++RB0+94NlDL81atO7GX55uUKueo0txHNtvEyI6D7WdMw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "safer-buffer": ">= 2.1.2 < 3.0.0"
      },
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/inherits": {
      "version": "2.0.4",
      "resolved": "https://registry.npmjs.org/inherits/-/inherits-2.0.4.tgz",
      "integrity": "sha512-k/vGaX4/Yla3WzyMCvTQOXYeIHvqOKtnqBduzTHpzpQZzAskKMhZ2K+EnBiSM9zGSoIFeMpXKxa4dYeZIQqewQ==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/ip-address": {
      "version": "10.7.7",
      "resolved": "https://registry.npmjs.org/ip-address/-/ip-address-10.7.7.tgz",
      "integrity": "sha512-He15rAs4jip5AEAz7XM9L+S6Y8LBMIDj6YewbYuJfmDnOCKWb+3TLOGnHFBTAIW7wpm5ohtZ+Xyo5PEaG+O2vQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 12"
      }
    },
    "node_modules/is-buffer": {
      "version": "1.1.6",
      "resolved": "https://registry.npmjs.org/is-buffer/-/is-buffer-1.1.6.tgz",
      "integrity": "sha512-NcdALwpXkTm5Zvvbk7owOUSvVvBKDgKP5/ewfXEznmQFfs4ZRmanOeKBTjRVjka3QFoN6XJ+9F3USqfHqTaU5w==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/is-extglob": {
      "version": "2.1.1",
      "resolved": "https://registry.npmjs.org/is-extglob/-/is-extglob-2.1.1.tgz",
      "integrity": "sha512-SbKbANkN603Vi4jEZv49LeVJMn4yGwsbzZworEoyEiutsN3nJYdbO36zfhGJ6QEDpOZIFkDtnq5JRxmvl3jsoQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/is-fullwidth-code-point": {
      "version": "3.0.0",
      "resolved": "https://registry.npmjs.org/is-fullwidth-code-point/-/is-fullwidth-code-point-3.0.0.tgz",
      "integrity": "sha512-zymm5+u+sCsSWyD9qNaejV3DFvhCKclKdizYaJUuHA83RLjb7nSuGnddCHGv0hk+KY7BMAlsWeK4Ueg6EV6XQg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/is-glob": {
      "version": "4.0.3",
      "resolved": "https://registry.npmjs.org/is-glob/-/is-glob-4.0.3.tgz",
      "integrity": "sha512-xelSayHH36ZgE7ZWhli7pW34hNbNl8Ojv5KVmkJD4hBdD3th8Tfk9vYasLM+mXWOZhFkgZfxhLSnrwRr4elSSg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "is-extglob": "^2.1.1"
      },
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/is-number": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/is-number/-/is-number-2.1.0.tgz",
      "integrity": "sha512-QUzH43Gfb9+5yckcrSA0VBDwEtDUchrk4F6tfJZQuNzDJbEDB9cZNzSfXGQ1jqmdDY/kl41lUOWM9syA8z8jlg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "kind-of": "^3.0.2"
      },
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/is-number/node_modules/kind-of": {
      "version": "3.2.2",
      "resolved": "https://registry.npmjs.org/kind-of/-/kind-of-3.2.2.tgz",
      "integrity": "sha512-NOW9QQXMoZGg/oqnVNoNTTIFEIid1627WCffUBJEdMxYApq7mNE7CpzucIPc+ZQg25Phej7IJSmX3hO+oblOtQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "is-buffer": "^1.1.5"
      },
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/is-self-closing": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/is-self-closing/-/is-self-closing-1.0.1.tgz",
      "integrity": "sha512-E+60FomW7Blv5GXTlYee2KDrnG6srxF7Xt1SjrhWUGUEsTFIqY/nq2y3DaftCsgUMdh89V07IVfhY9KIJhLezg==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "self-closing-tags": "^1.0.1"
      },
      "engines": {
        "node": ">=0.12.0"
      }
    },
    "node_modules/is-typedarray": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/is-typedarray/-/is-typedarray-1.0.0.tgz",
      "integrity": "sha512-cyA56iCMHAh5CdzjJIa4aohJyeO1YbwLi3Jc35MmRU6poroFjIGZzUzupGiRPOjgHg9TLu43xbpwXk523fMxKA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/isarray": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/isarray/-/isarray-1.0.0.tgz",
      "integrity": "sha512-VLghIWNM6ELQzo7zwmcg0NmTVyWKYjvIeM83yjp0wRDTmUnrM678fQbcKBo6n2CJEF0szoG//ytg+TKla89ALQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/isobject": {
      "version": "0.2.0",
      "resolved": "https://registry.npmjs.org/isobject/-/isobject-0.2.0.tgz",
      "integrity": "sha512-VaWq6XYAsbvM0wf4dyBO7WH9D7GosB7ZZlqrawI9BBiTMINBeCyqSKBa35m870MY3O4aM31pYyZi9DfGrYMJrQ==",
      "dev": true,
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/isstream": {
      "version": "0.1.2",
      "resolved": "https://registry.npmjs.org/isstream/-/isstream-0.1.2.tgz",
      "integrity": "sha512-Yljz7ffyPbrLpLngrMtZ7NduUgVvi6wG9RJ9IUcyCd59YQ911PBJphODUcbOVbqYfxe1wuYf/LJ8PauMRwsM/g==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jose": {
      "version": "4.14.4",
      "resolved": "https://registry.npmjs.org/jose/-/jose-4.14.4.tgz",
      "integrity": "sha512-j8GhLiKmUAh+dsFXlX1aJCbt5KMibuKb+d7j1JaOJG6s2UjX1PQlW+OKB/sD4a/5ZYF4RcmYmLSndOoU3Lt/3g==",
      "dev": true,
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/panva"
      }
    },
    "node_modules/js-md4": {
      "version": "0.3.2",
      "resolved": "https://registry.npmjs.org/js-md4/-/js-md4-0.3.2.tgz",
      "integrity": "sha512-/GDnfQYsltsjRswQhN9fhv3EMw2sCpUdrdxyWDOUK7eyD++r3gRhzgiQgc/x4MAv2i1iuQ4lxO5mvqM3vj4bwA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/js-sha512": {
      "version": "0.9.0",
      "resolved": "https://registry.npmjs.org/js-sha512/-/js-sha512-0.9.0.tgz",
      "integrity": "sha512-mirki9WS/SUahm+1TbAPkqvbCiCfOAAsyXeHxK1UkullnJVVqoJG2pL9ObvT05CN+tM7fxhfYm0NbXn+1hWoZg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/jsbn": {
      "version": "0.1.1",
      "resolved": "https://registry.npmjs.org/jsbn/-/jsbn-0.1.1.tgz",
      "integrity": "sha512-UVU9dibq2JcFWxQPA6KCqj5O42VOmAY3zQUfEKxU0KpTGXwNoCjkX1e13eHNvw/xPynt6pU0rZ1htjWTNTSXsg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/json-schema": {
      "version": "0.4.0",
      "resolved": "https://registry.npmjs.org/json-schema/-/json-schema-0.4.0.tgz",
      "integrity": "sha512-es94M3nTIfsEPisRafak+HDLfHXnKBhV3vU5eqPcS3flIWqcxJWgXHXiey3YrpaNsanY5ei1VoYEbOzijuq9BA==",
      "dev": true,
      "license": "(AFL-2.1 OR BSD-3-Clause)"
    },
    "node_modules/json-schema-traverse": {
      "version": "0.4.1",
      "resolved": "https://registry.npmjs.org/json-schema-traverse/-/json-schema-traverse-0.4.1.tgz",
      "integrity": "sha512-xbbCH5dCYU5T8LcEhhuh7HJ88HXuW3qsI3Y0zOZFKfZEHcpWiHU/Jxzk629Brsab/mMiHQti9wMP+845RPe3Vg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/json-stringify-safe": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/json-stringify-safe/-/json-stringify-safe-5.0.1.tgz",
      "integrity": "sha512-ZClg6AaYvamvYEE82d3Iyd3vSSIjQ+odgjaTzRuO3s7toCdFKczob2i0zCh7JE8kWn17yvAWhUVxvqGwUalsRA==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/jsprim": {
      "version": "2.0.2",
      "resolved": "https://registry.npmjs.org/jsprim/-/jsprim-2.0.2.tgz",
      "integrity": "sha512-gqXddjPqQ6G40VdnI6T6yObEC+pDNvyP95wdQhkWkg7crHH3km5qP1FsOXEkzEQwnz6gz5qGTn1c2Y52wP3OyQ==",
      "dev": true,
      "engines": [
        "node >=0.6.0"
      ],
      "license": "MIT",
      "dependencies": {
        "assert-plus": "1.0.0",
        "extsprintf": "1.3.0",
        "json-schema": "0.4.0",
        "verror": "1.10.0"
      }
    },
    "node_modules/kind-of": {
      "version": "6.0.3",
      "resolved": "https://registry.npmjs.org/kind-of/-/kind-of-6.0.3.tgz",
      "integrity": "sha512-dcS1ul+9tmeD95T+x28/ehLgd9mENa3LsvDTtzm3vyBEO7RPptvAD+t44WVXaUjTBRcrpFeFlC8WCruUR456hw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/liquid-json": {
      "version": "0.3.1",
      "resolved": "https://registry.npmjs.org/liquid-json/-/liquid-json-0.3.1.tgz",
      "integrity": "sha512-wUayTU8MS827Dam6MxgD72Ui+KOSF+u/eIqpatOtjnvgJ0+mnDq33uC2M7J0tPK+upe/DpUAuK4JUU89iBoNKQ==",
      "dev": true,
      "license": "Apache-2.0",
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/lodash": {
      "version": "4.17.21",
      "resolved": "https://registry.npmjs.org/lodash/-/lodash-4.17.21.tgz",
      "integrity": "sha512-v2kDEe57lecTulaDIuNTPy3Ry4gLGJ6Z1O3vE1krgXZNrsQ+LFTGHVxVjcXPs17LhbZVGedAJv8XZ1tvj5FvSg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/lru-cache": {
      "version": "6.0.0",
      "resolved": "https://registry.npmjs.org/lru-cache/-/lru-cache-6.0.0.tgz",
      "integrity": "sha512-Jo6dJ04CmSjuznwJSS3pUeWmd/H0ffTlkXXgwZi+eq1UCmqQwCh+eLsYOYCwY991i2Fah4h1BEMCx4qThGbsiA==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "yallist": "^4.0.0"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/math-intrinsics": {
      "version": "1.1.0",
      "resolved": "https://registry.npmjs.org/math-intrinsics/-/math-intrinsics-1.1.0.tgz",
      "integrity": "sha512-/IXtbwEk5HTPyEwyKX6hGkYXxM9nbj64B+ilVJnC/R6B0pH5G4V3b0pVbL7DBj4tkhBAppbQUlf6F6Xl9LHu1g==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      }
    },
    "node_modules/micromatch": {
      "version": "4.0.8",
      "resolved": "https://registry.npmjs.org/micromatch/-/micromatch-4.0.8.tgz",
      "integrity": "sha512-PXwfBhYu0hBCPw8Dn0E+WDYb7af3dSLVWKi3HGv84IdF4TyFoC0ysxFd0Goxw7nSv4T/PzEJQxsYsEiFCKo2BA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "braces": "^3.0.3",
        "picomatch": "^2.3.1"
      },
      "engines": {
        "node": ">=8.6"
      }
    },
    "node_modules/mime-db": {
      "version": "1.52.0",
      "resolved": "https://registry.npmjs.org/mime-db/-/mime-db-1.52.0.tgz",
      "integrity": "sha512-sPU4uV7dYlvtWJxwwxHD0PuihVNiE7TyAbQ5SWxDCB9mUYvOgroQOwYQQOKPJ8CIbE+1ETVlOoK1UC2nU3gYvg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/mime-format": {
      "version": "2.0.1",
      "resolved": "https://registry.npmjs.org/mime-format/-/mime-format-2.0.1.tgz",
      "integrity": "sha512-XxU3ngPbEnrYnNbIX+lYSaYg0M01v6p2ntd2YaFksTu0vayaw5OJvbdRyWs07EYRlLED5qadUZ+xo+XhOvFhwg==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "charset": "^1.0.0"
      }
    },
    "node_modules/mime-types": {
      "version": "2.1.35",
      "resolved": "https://registry.npmjs.org/mime-types/-/mime-types-2.1.35.tgz",
      "integrity": "sha512-ZDY+bPm5zTTF+YpCrAU9nK0UgICYPT0QtT1NZWFv4s++TNkcgVaT0g6+4R2uI4MjQjzysHB1zxuWL50hzaeXiw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "mime-db": "1.52.0"
      },
      "engines": {
        "node": ">= 0.6"
      }
    },
    "node_modules/minimalistic-assert": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/minimalistic-assert/-/minimalistic-assert-1.0.1.tgz",
      "integrity": "sha512-UtJcAD4yEaGtjPezWuO9wC4nwUnVH/8/Im3yEHQP4b67cXlD/Qr9hdITCU1xDbSEXg2XKNaP8jsReV7vQd00/A==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/minimist": {
      "version": "1.2.8",
      "resolved": "https://registry.npmjs.org/minimist/-/minimist-1.2.8.tgz",
      "integrity": "sha512-2yyAR8qBkN3YuheJanUpWC5U3bb5osDywNB8RzDVlDwDHbocAJveqqj1u8+SVD7jkWT4yvsHCpWqqWqAxb0zCA==",
      "dev": true,
      "license": "MIT",
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/mkdirp": {
      "version": "3.0.1",
      "resolved": "https://registry.npmjs.org/mkdirp/-/mkdirp-3.0.1.tgz",
      "integrity": "sha512-+NsyUUAZDmo6YVHzL/stxSu3t9YS1iljliy3BSDrXJ/dkn1KYdmtZODGGjLcc9XLgVVpH4KshHB8XmZgMhaBXg==",
      "dev": true,
      "license": "MIT",
      "bin": {
        "mkdirp": "dist/cjs/src/bin.js"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/isaacs"
      }
    },
    "node_modules/moment": {
      "version": "2.31.0",
      "resolved": "https://registry.npmjs.org/moment/-/moment-2.31.0.tgz",
      "integrity": "sha512-0acOTfMiWOheYS4eoWb80yYMb/JLvVv9SHbs2PehaDzfUG0Bw855SKyk0IKTnPGa5+U2bmi3W68l1+sGLX/pvw==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": "*"
      }
    },
    "node_modules/moment-timezone": {
      "version": "0.5.35",
      "resolved": "https://registry.npmjs.org/moment-timezone/-/moment-timezone-0.5.35.tgz",
      "integrity": "sha512-cY/pBOEXepQvlgli06ttCTKcIf8cD1nmNwOKQQAdHBqYApQSpAqotBMX0RJZNgMp6i0PlZuf1mFtnlyEkwyvFw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "moment": ">= 2.9.0"
      },
      "engines": {
        "node": "*"
      }
    },
    "node_modules/ms": {
      "version": "2.1.3",
      "resolved": "https://registry.npmjs.org/ms/-/ms-2.1.3.tgz",
      "integrity": "sha512-6FlzubTLZG3J2a/NVCAleEhjzq5oxgHyaCU9yYXvcLsvoVaHJq/s5xXI6/XXP6tz7R9xAOtHnSO/tXtF3WRTlA==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/neo-async": {
      "version": "2.6.2",
      "resolved": "https://registry.npmjs.org/neo-async/-/neo-async-2.6.2.tgz",
      "integrity": "sha512-Yd3UES5mWCSqR+qNT93S3UoYUkqAZ9lLg8a7g9rimsWmYGK8cVToA4/sF3RrshdyV3sAGMXVUmpMYOw+dLpOuw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/newman": {
      "version": "6.2.3",
      "resolved": "https://registry.npmjs.org/newman/-/newman-6.2.3.tgz",
      "integrity": "sha512-zEVE34MnF0cMZ14qNIx1Ghxeu1tsy0YD0sT2eBd+bIZD8eSMFlHvcvSksUVyX5s8gLlSmWAhtTziZ0NZlfk05A==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "@postman/tough-cookie": "4.1.3-postman.1",
        "async": "3.2.5",
        "chardet": "2.0.0",
        "cli-progress": "3.12.0",
        "cli-table3": "0.6.5",
        "colors": "1.4.0",
        "commander": "11.1.0",
        "csv-parse": "4.16.3",
        "filesize": "10.1.4",
        "liquid-json": "0.3.1",
        "lodash": "4.17.21",
        "mkdirp": "3.0.1",
        "postman-collection": "4.4.0",
        "postman-collection-transformer": "4.1.8",
        "postman-request": "2.88.1-postman.48",
        "postman-runtime": "7.39.1",
        "pretty-ms": "7.0.1",
        "semver": "7.6.3",
        "serialised-error": "1.1.3",
        "word-wrap": "1.2.5",
        "xmlbuilder": "15.1.1"
      },
      "bin": {
        "newman": "bin/newman.js"
      },
      "engines": {
        "node": ">=16"
      }
    },
    "node_modules/newman-reporter-htmlextra": {
      "version": "1.23.1",
      "resolved": "https://registry.npmjs.org/newman-reporter-htmlextra/-/newman-reporter-htmlextra-1.23.1.tgz",
      "integrity": "sha512-ufa7QBel1DBBjBwsoMbZVlooO44I5yGBls/Z+5qyVpYKaPOpSzIfUVURdiF85YNyRKkQqyaYTp2QJWif4SJoiQ==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "@budibase/handlebars-helpers": "0.13.1",
        "chalk": "4.1.2",
        "cli-progress": "3.10.0",
        "commander": "6.2.1",
        "filesize": "6.4.0",
        "handlebars": "4.7.7",
        "lodash": "4.17.21",
        "moment-timezone": "0.5.35",
        "pretty-ms": "7.0.1"
      },
      "bin": {
        "newman-reporter-htmlextra": "bin/htmlextra.js"
      },
      "engines": {
        "node": ">=6"
      },
      "peerDependencies": {
        "newman": "^6.0.0"
      }
    },
    "node_modules/newman-reporter-htmlextra/node_modules/cli-progress": {
      "version": "3.10.0",
      "resolved": "https://registry.npmjs.org/cli-progress/-/cli-progress-3.10.0.tgz",
      "integrity": "sha512-kLORQrhYCAtUPLZxqsAt2YJGOvRdt34+O6jl5cQGb7iF3dM55FQZlTR+rQyIK9JUcO9bBMwZsTlND+3dmFU2Cw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "string-width": "^4.2.0"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/newman-reporter-htmlextra/node_modules/commander": {
      "version": "6.2.1",
      "resolved": "https://registry.npmjs.org/commander/-/commander-6.2.1.tgz",
      "integrity": "sha512-U7VdrJFnJgo4xjrHpTzu0yrHPGImdsmD95ZlgYSEajAn2JKzDhDTPG9kBTefmObL2w/ngeZnilk+OV9CG3d7UA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/newman-reporter-htmlextra/node_modules/filesize": {
      "version": "6.4.0",
      "resolved": "https://registry.npmjs.org/filesize/-/filesize-6.4.0.tgz",
      "integrity": "sha512-mjFIpOHC4jbfcTfoh4rkWpI31mF7viw9ikj/JyLoKzqlwG/YsefKfvYlYhdYdg/9mtK2z1AzgN/0LvVQ3zdlSQ==",
      "dev": true,
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">= 0.4.0"
      }
    },
    "node_modules/node-forge": {
      "version": "1.3.1",
      "resolved": "https://registry.npmjs.org/node-forge/-/node-forge-1.3.1.tgz",
      "integrity": "sha512-dPEtOeMvF9VMcYV/1Wb8CPoVAXtp6MKMlcbAt4ddqmGqUJ6fQZFXkNZNkNlfevtNkGtaSoXf/vNNNSvgrdXwtA==",
      "dev": true,
      "license": "(BSD-3-Clause OR GPL-2.0)",
      "engines": {
        "node": ">= 6.13.0"
      }
    },
    "node_modules/node-oauth1": {
      "version": "1.3.0",
      "resolved": "https://registry.npmjs.org/node-oauth1/-/node-oauth1-1.3.0.tgz",
      "integrity": "sha512-0yggixNfrA1KcBwvh/Hy2xAS1Wfs9dcg6TdFf2zN7gilcAigMdrtZ4ybrBSXBgLvGDw9V1p2MRnGBMq7XjTWLg==",
      "dev": true,
      "license": "Apache-2.0"
    },
    "node_modules/oauth-sign": {
      "version": "0.9.0",
      "resolved": "https://registry.npmjs.org/oauth-sign/-/oauth-sign-0.9.0.tgz",
      "integrity": "sha512-fexhUFFPTGV8ybAtSIGbV6gOkSv8UtRbDBnAyLQw4QPKkgNlsH2ByPGtMUqdWkos6YCRmAqViwgZrJc/mRDzZQ==",
      "dev": true,
      "license": "Apache-2.0",
      "engines": {
        "node": "*"
      }
    },
    "node_modules/object-hash": {
      "version": "1.3.1",
      "resolved": "https://registry.npmjs.org/object-hash/-/object-hash-1.3.1.tgz",
      "integrity": "sha512-OSuu/pU4ENM9kmREg0BdNrUDIl1heYa4mBZacJc+vVWz4GtAwu7jO8s4AIt2aGRUTqxykpWzI3Oqnsm13tTMDA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 0.10.0"
      }
    },
    "node_modules/object-inspect": {
      "version": "1.14.0",
      "resolved": "https://registry.npmjs.org/object-inspect/-/object-inspect-1.14.0.tgz",
      "integrity": "sha512-IVgHNlp/jwQX271+Xzoq9LZNTWXxZK+cEOrGBOBxXNbn7fapnZ+Ts6TVMgNOuAezwG2wdtnMX97tTPK6VEnuOQ==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/parse-ms": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/parse-ms/-/parse-ms-2.1.0.tgz",
      "integrity": "sha512-kHt7kzLoS9VBZfUsiKjv43mr91ea+U05EyKkEtqp7vNbHxmaVuEqN7XxeEVnGrMtYOAxGrDElSi96K7EgO1zCA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/performance-now": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/performance-now/-/performance-now-2.1.0.tgz",
      "integrity": "sha512-7EAHlyLHI56VEIdK57uwHdHKIaAGbnXPiw0yWbarQZOKaKpvUIgW0jWRVLiatnM+XXlSwsanIBH/hzGMJulMow==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/picomatch": {
      "version": "2.3.2",
      "resolved": "https://registry.npmjs.org/picomatch/-/picomatch-2.3.2.tgz",
      "integrity": "sha512-V7+vQEJ06Z+c5tSye8S+nHUfI51xoXIXjHQ99cQtKUkQqqO1kO/KCJUfZXuB47h/YBlDhah2H3hdUGXn8ie0oA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8.6"
      },
      "funding": {
        "url": "https://github.com/sponsors/jonschlinkert"
      }
    },
    "node_modules/postman-collection": {
      "version": "4.4.0",
      "resolved": "https://registry.npmjs.org/postman-collection/-/postman-collection-4.4.0.tgz",
      "integrity": "sha512-2BGDFcUwlK08CqZFUlIC8kwRJueVzPjZnnokWPtJCd9f2J06HBQpGL7t2P1Ud1NEsK9NHq9wdipUhWLOPj5s/Q==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "@faker-js/faker": "5.5.3",
        "file-type": "3.9.0",
        "http-reasons": "0.1.0",
        "iconv-lite": "0.6.3",
        "liquid-json": "0.3.1",
        "lodash": "4.17.21",
        "mime-format": "2.0.1",
        "mime-types": "2.1.35",
        "postman-url-encoder": "3.0.5",
        "semver": "7.5.4",
        "uuid": "8.3.2"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/postman-collection-transformer": {
      "version": "4.1.8",
      "resolved": "https://registry.npmjs.org/postman-collection-transformer/-/postman-collection-transformer-4.1.8.tgz",
      "integrity": "sha512-smJ6X7Z7kbg6hp7JZPFixrSN3J3WkQed7DrWCC5tF7IxOMpFLqhtTtGssY8nD1inP8+mJf+N72Pf2ttUAHgBKw==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "commander": "8.3.0",
        "inherits": "2.0.4",
        "lodash": "4.17.21",
        "semver": "7.5.4",
        "strip-json-comments": "3.1.1"
      },
      "bin": {
        "postman-collection-transformer": "bin/transform-collection.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/postman-collection-transformer/node_modules/commander": {
      "version": "8.3.0",
      "resolved": "https://registry.npmjs.org/commander/-/commander-8.3.0.tgz",
      "integrity": "sha512-OkTL9umf+He2DZkUq8f8J9of7yL6RJKI24dVITBmNfZBmri9zYZQrKkuXiKhyfPSu8tUhnVBB1iKXevvnlR4Ww==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 12"
      }
    },
    "node_modules/postman-collection-transformer/node_modules/semver": {
      "version": "7.5.4",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.5.4.tgz",
      "integrity": "sha512-1bCSESV6Pv+i21Hvpxp3Dx+pSD8lIPt8uVjRrxAUt/nbswYc+tK6Y2btiULjd4+fnq15PX+nqQDC7Oft7WkwcA==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "lru-cache": "^6.0.0"
      },
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/postman-collection/node_modules/semver": {
      "version": "7.5.4",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.5.4.tgz",
      "integrity": "sha512-1bCSESV6Pv+i21Hvpxp3Dx+pSD8lIPt8uVjRrxAUt/nbswYc+tK6Y2btiULjd4+fnq15PX+nqQDC7Oft7WkwcA==",
      "dev": true,
      "license": "ISC",
      "dependencies": {
        "lru-cache": "^6.0.0"
      },
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/postman-collection/node_modules/uuid": {
      "version": "8.3.2",
      "resolved": "https://registry.npmjs.org/uuid/-/uuid-8.3.2.tgz",
      "integrity": "sha512-+NYs2QeMWy+GWFOEm9xnn6HCDp0l7QBD7ml8zLUmJ+93Q5NF0NocErnwkTkXVFNiX3/fpC6afS8Dhb/gz7R7eg==",
      "deprecated": "uuid@10 and below is no longer supported.  For ESM codebases, update to uuid@latest.  For CommonJS codebases, use uuid@11 (but be aware this version will likely be deprecated in 2028).",
      "dev": true,
      "license": "MIT",
      "bin": {
        "uuid": "dist/bin/uuid"
      }
    },
    "node_modules/postman-request": {
      "version": "2.88.1-postman.48",
      "resolved": "https://registry.npmjs.org/postman-request/-/postman-request-2.88.1-postman.48.tgz",
      "integrity": "sha512-E32FGh8ig2KDvzo4Byi7Ibr+wK2gNKPSqXoNsvjdCHgDBxSK4sCUwv+aa3zOBUwfiibPImHMy0WdlDSSCTqTuw==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "@postman/form-data": "~3.1.1",
        "@postman/tough-cookie": "~4.1.3-postman.1",
        "@postman/tunnel-agent": "^0.6.8",
        "aws-sign2": "~0.7.0",
        "aws4": "^1.12.0",
        "caseless": "~0.12.0",
        "combined-stream": "~1.0.6",
        "extend": "~3.0.2",
        "forever-agent": "~0.6.1",
        "http-signature": "~1.4.0",
        "is-typedarray": "~1.0.0",
        "isstream": "~0.1.2",
        "json-stringify-safe": "~5.0.1",
        "mime-types": "^2.1.35",
        "oauth-sign": "~0.9.0",
        "qs": "~6.14.1",
        "safe-buffer": "^5.1.2",
        "socks-proxy-agent": "^8.0.5",
        "stream-length": "^1.0.2",
        "uuid": "^8.3.2"
      },
      "engines": {
        "node": ">= 16"
      }
    },
    "node_modules/postman-request/node_modules/uuid": {
      "version": "8.3.2",
      "resolved": "https://registry.npmjs.org/uuid/-/uuid-8.3.2.tgz",
      "integrity": "sha512-+NYs2QeMWy+GWFOEm9xnn6HCDp0l7QBD7ml8zLUmJ+93Q5NF0NocErnwkTkXVFNiX3/fpC6afS8Dhb/gz7R7eg==",
      "deprecated": "uuid@10 and below is no longer supported.  For ESM codebases, update to uuid@latest.  For CommonJS codebases, use uuid@11 (but be aware this version will likely be deprecated in 2028).",
      "dev": true,
      "license": "MIT",
      "bin": {
        "uuid": "dist/bin/uuid"
      }
    },
    "node_modules/postman-runtime": {
      "version": "7.39.1",
      "resolved": "https://registry.npmjs.org/postman-runtime/-/postman-runtime-7.39.1.tgz",
      "integrity": "sha512-IRNrBE0l1K3ZqQhQVYgF6MPuqOB9HqYncal+a7RpSS+sysKLhJMkC9SfUn1HVuOpokdPkK92ykvPzj8kCOLYAg==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "@postman/tough-cookie": "4.1.3-postman.1",
        "async": "3.2.5",
        "aws4": "1.12.0",
        "handlebars": "4.7.8",
        "httpntlm": "1.8.13",
        "jose": "4.14.4",
        "js-sha512": "0.9.0",
        "lodash": "4.17.21",
        "mime-types": "2.1.35",
        "node-forge": "1.3.1",
        "node-oauth1": "1.3.0",
        "performance-now": "2.1.0",
        "postman-collection": "4.4.0",
        "postman-request": "2.88.1-postman.34",
        "postman-sandbox": "4.7.1",
        "postman-url-encoder": "3.0.5",
        "serialised-error": "1.1.3",
        "strip-json-comments": "3.1.1",
        "uuid": "8.3.2"
      },
      "engines": {
        "node": ">=12"
      }
    },
    "node_modules/postman-runtime/node_modules/aws4": {
      "version": "1.12.0",
      "resolved": "https://registry.npmjs.org/aws4/-/aws4-1.12.0.tgz",
      "integrity": "sha512-NmWvPnx0F1SfrQbYwOi7OeaNGokp9XhzNioJ/CSBs8Qa4vxug81mhJEAVZwxXuBmYB5KDRfMq/F3RR0BIU7sWg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/postman-runtime/node_modules/handlebars": {
      "version": "4.7.8",
      "resolved": "https://registry.npmjs.org/handlebars/-/handlebars-4.7.8.tgz",
      "integrity": "sha512-vafaFqs8MZkRrSX7sFVUdo3ap/eNiLnb4IakshzvP56X5Nr1iGKAIqdX6tMlm6HcNRIkr6AxO5jFEoJzzpT8aQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "minimist": "^1.2.5",
        "neo-async": "^2.6.2",
        "source-map": "^0.6.1",
        "wordwrap": "^1.0.0"
      },
      "bin": {
        "handlebars": "bin/handlebars"
      },
      "engines": {
        "node": ">=0.4.7"
      },
      "optionalDependencies": {
        "uglify-js": "^3.1.4"
      }
    },
    "node_modules/postman-runtime/node_modules/http-signature": {
      "version": "1.3.6",
      "resolved": "https://registry.npmjs.org/http-signature/-/http-signature-1.3.6.tgz",
      "integrity": "sha512-3adrsD6zqo4GsTqtO7FyrejHNv+NgiIfAfv68+jVlFmSr9OGy7zrxONceFRLKvnnZA5jbxQBX1u9PpB6Wi32Gw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "assert-plus": "^1.0.0",
        "jsprim": "^2.0.2",
        "sshpk": "^1.14.1"
      },
      "engines": {
        "node": ">=0.10"
      }
    },
    "node_modules/postman-runtime/node_modules/postman-request": {
      "version": "2.88.1-postman.34",
      "resolved": "https://registry.npmjs.org/postman-request/-/postman-request-2.88.1-postman.34.tgz",
      "integrity": "sha512-GkolJ4cIzgamcwHRDkeZc/taFWO1u2HuGNML47K9ZAsFH2LdEkS5Yy8QanpzhjydzV3WWthl9v60J8E7SjKodQ==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "@postman/form-data": "~3.1.1",
        "@postman/tough-cookie": "~4.1.3-postman.1",
        "@postman/tunnel-agent": "^0.6.3",
        "aws-sign2": "~0.7.0",
        "aws4": "^1.12.0",
        "brotli": "^1.3.3",
        "caseless": "~0.12.0",
        "combined-stream": "~1.0.6",
        "extend": "~3.0.2",
        "forever-agent": "~0.6.1",
        "har-validator": "~5.1.3",
        "http-signature": "~1.3.1",
        "is-typedarray": "~1.0.0",
        "isstream": "~0.1.2",
        "json-stringify-safe": "~5.0.1",
        "mime-types": "^2.1.35",
        "oauth-sign": "~0.9.0",
        "performance-now": "^2.1.0",
        "qs": "~6.5.3",
        "safe-buffer": "^5.1.2",
        "stream-length": "^1.0.2",
        "uuid": "^8.3.2"
      },
      "engines": {
        "node": ">= 6"
      }
    },
    "node_modules/postman-runtime/node_modules/qs": {
      "version": "6.5.5",
      "resolved": "https://registry.npmjs.org/qs/-/qs-6.5.5.tgz",
      "integrity": "sha512-mzR4sElr1bfCaPJe7m8ilJ6ZXdDaGoObcYR0ZHSsktM/Lt21MVHj5De30GQH2eiZ1qGRTO7LCAzQsUeXTNexWQ==",
      "dev": true,
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=0.6"
      }
    },
    "node_modules/postman-runtime/node_modules/uuid": {
      "version": "8.3.2",
      "resolved": "https://registry.npmjs.org/uuid/-/uuid-8.3.2.tgz",
      "integrity": "sha512-+NYs2QeMWy+GWFOEm9xnn6HCDp0l7QBD7ml8zLUmJ+93Q5NF0NocErnwkTkXVFNiX3/fpC6afS8Dhb/gz7R7eg==",
      "deprecated": "uuid@10 and below is no longer supported.  For ESM codebases, update to uuid@latest.  For CommonJS codebases, use uuid@11 (but be aware this version will likely be deprecated in 2028).",
      "dev": true,
      "license": "MIT",
      "bin": {
        "uuid": "dist/bin/uuid"
      }
    },
    "node_modules/postman-sandbox": {
      "version": "4.7.1",
      "resolved": "https://registry.npmjs.org/postman-sandbox/-/postman-sandbox-4.7.1.tgz",
      "integrity": "sha512-H2wYSLK0mB588IaxoLrLoPbpmxsIcwFtgaK2c8gAsAQ+TgYFePwb4qdeVcYDMqmwrLd77/ViXkjasP/sBMz1sQ==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "lodash": "4.17.21",
        "postman-collection": "4.4.0",
        "teleport-javascript": "1.0.0",
        "uvm": "2.1.1"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/postman-url-encoder": {
      "version": "3.0.5",
      "resolved": "https://registry.npmjs.org/postman-url-encoder/-/postman-url-encoder-3.0.5.tgz",
      "integrity": "sha512-jOrdVvzUXBC7C+9gkIkpDJ3HIxOHTIqjpQ4C1EMt1ZGeMvSEpbFCKq23DEfgsj46vMnDgyQf+1ZLp2Wm+bKSsA==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "punycode": "^2.1.1"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/pretty-ms": {
      "version": "7.0.1",
      "resolved": "https://registry.npmjs.org/pretty-ms/-/pretty-ms-7.0.1.tgz",
      "integrity": "sha512-973driJZvxiGOQ5ONsFhOF/DtzPMOMtgC11kCpUrPGMTgqp2q/1gwzCquocrN33is0VZ5GFHXZYMM9l6h67v2Q==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "parse-ms": "^2.1.0"
      },
      "engines": {
        "node": ">=10"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/psl": {
      "version": "1.15.0",
      "resolved": "https://registry.npmjs.org/psl/-/psl-1.15.0.tgz",
      "integrity": "sha512-JZd3gMVBAVQkSs6HdNZo9Sdo0LNcQeMNP3CozBJb3JYC/QUYZTnKxP+f8oWRX4rHP5EurWxqAHTSwUCjlNKa1w==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "punycode": "^2.3.1"
      },
      "funding": {
        "url": "https://github.com/sponsors/lupomontero"
      }
    },
    "node_modules/punycode": {
      "version": "2.3.1",
      "resolved": "https://registry.npmjs.org/punycode/-/punycode-2.3.1.tgz",
      "integrity": "sha512-vYt7UD1U9Wg6138shLtLOvdAu+8DsC/ilFtEVHcH+wydcSpNE20AfSOduf6MkRFahL5FY7X1oU7nKVZFtfq8Fg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=6"
      }
    },
    "node_modules/qs": {
      "version": "6.14.3",
      "resolved": "https://registry.npmjs.org/qs/-/qs-6.14.3.tgz",
      "integrity": "sha512-rQNAwFzg3KZjjfANpCQOAoZwHQvcpWuabal4khEuSStXNnVh6iLM+yscBqdSZuj+dRNl99Cgq5OuVyDBJZWq6Q==",
      "dev": true,
      "license": "BSD-3-Clause",
      "dependencies": {
        "side-channel": "^1.1.1"
      },
      "engines": {
        "node": ">=0.6"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/querystringify": {
      "version": "2.2.0",
      "resolved": "https://registry.npmjs.org/querystringify/-/querystringify-2.2.0.tgz",
      "integrity": "sha512-FIqgj2EUvTa7R50u0rGsyTftzjYmv/a3hO345bZNrqabNqjtgiDMgmo4mkUjd+nzU5oF3dClKqFIPUKybUyqoQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/relative": {
      "version": "3.0.2",
      "resolved": "https://registry.npmjs.org/relative/-/relative-3.0.2.tgz",
      "integrity": "sha512-Q5W2qeYtY9GbiR8z1yHNZ1DGhyjb4AnLEjt8iE6XfcC1QIu+FAtj3HQaO0wH28H1mX6cqNLvAqWhP402dxJGyA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "isobject": "^2.0.0"
      },
      "engines": {
        "node": ">= 0.8.0"
      }
    },
    "node_modules/relative/node_modules/isobject": {
      "version": "2.1.0",
      "resolved": "https://registry.npmjs.org/isobject/-/isobject-2.1.0.tgz",
      "integrity": "sha512-+OUdGJlgjOBZDfxnDjYYG6zp487z0JGNQq3cYQYg5f5hKR+syHMsaztzGeml/4kGG55CSpKSpWTY+jYGgsHLgA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "isarray": "1.0.0"
      },
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/requires-port": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/requires-port/-/requires-port-1.0.0.tgz",
      "integrity": "sha512-KigOCHcocU3XODJxsu8i/j8T9tzT4adHiecwORRQ0ZZFcp7ahwXuRU1m+yuO90C5ZUyGeGfocHDI14M3L3yDAQ==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/safe-buffer": {
      "version": "5.2.1",
      "resolved": "https://registry.npmjs.org/safe-buffer/-/safe-buffer-5.2.1.tgz",
      "integrity": "sha512-rp3So07KcdmmKbGvgaNxQSJr7bGVSVk5S9Eq1F+ppbRo70+YeaDxkw5Dd8NPN+GD6bjnYm2VuPuCXmpuYvmCXQ==",
      "dev": true,
      "funding": [
        {
          "type": "github",
          "url": "https://github.com/sponsors/feross"
        },
        {
          "type": "patreon",
          "url": "https://www.patreon.com/feross"
        },
        {
          "type": "consulting",
          "url": "https://feross.org/support"
        }
      ],
      "license": "MIT"
    },
    "node_modules/safer-buffer": {
      "version": "2.1.2",
      "resolved": "https://registry.npmjs.org/safer-buffer/-/safer-buffer-2.1.2.tgz",
      "integrity": "sha512-YZo3K82SD7Riyi0E1EQPojLz7kpepnSQI9IyPbHHg1XXXevb5dJI7tpyN2ADxGcQbHG7vcyRHk0cbwqcQriUtg==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/self-closing-tags": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/self-closing-tags/-/self-closing-tags-1.0.1.tgz",
      "integrity": "sha512-7t6hNbYMxM+VHXTgJmxwgZgLGktuXtVVD5AivWzNTdJBM4DBjnDKDzkf2SrNjihaArpeJYNjxkELBu1evI4lQA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.12.0"
      }
    },
    "node_modules/semver": {
      "version": "7.6.3",
      "resolved": "https://registry.npmjs.org/semver/-/semver-7.6.3.tgz",
      "integrity": "sha512-oVekP1cKtI+CTDvHWYFUcMtsK/00wmAEfyqKfNdARm8u1wNVhSgaX7A8d4UuIlUI5e84iEwOhs7ZPYRmzU9U6A==",
      "dev": true,
      "license": "ISC",
      "bin": {
        "semver": "bin/semver.js"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/serialised-error": {
      "version": "1.1.3",
      "resolved": "https://registry.npmjs.org/serialised-error/-/serialised-error-1.1.3.tgz",
      "integrity": "sha512-vybp3GItaR1ZtO2nxZZo8eOo7fnVaNtP3XE2vJKgzkKR2bagCkdJ1EpYYhEMd3qu/80DwQk9KjsNSxE3fXWq0g==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "object-hash": "^1.1.2",
        "stack-trace": "0.0.9",
        "uuid": "^3.0.0"
      }
    },
    "node_modules/serialised-error/node_modules/uuid": {
      "version": "3.4.0",
      "resolved": "https://registry.npmjs.org/uuid/-/uuid-3.4.0.tgz",
      "integrity": "sha512-HjSDRw6gZE5JMggctHBcjVak08+KEVhSIiDzFnT9S9aegmp85S/bReBVTb4QTFaRNptJ9kuYaNhnbNEOkbKb/A==",
      "deprecated": "uuid@10 and below is no longer supported.  For ESM codebases, update to uuid@latest.  For CommonJS codebases, use uuid@11 (but be aware this version will likely be deprecated in 2028).",
      "dev": true,
      "license": "MIT",
      "bin": {
        "uuid": "bin/uuid"
      }
    },
    "node_modules/side-channel": {
      "version": "1.1.1",
      "resolved": "https://registry.npmjs.org/side-channel/-/side-channel-1.1.1.tgz",
      "integrity": "sha512-6x6dK6zJdpTzF4sQeNYxwtvBzf6Eg4GtlesS94HOvTudUeyK2WXAaIfmDgsyslYrRBeFIlsi54AYsFGUuhmvrQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0",
        "object-inspect": "^1.13.4",
        "side-channel-list": "^1.0.1",
        "side-channel-map": "^1.0.1",
        "side-channel-weakmap": "^1.0.2"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/side-channel-list": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/side-channel-list/-/side-channel-list-1.0.1.tgz",
      "integrity": "sha512-mjn/0bi/oUURjc5Xl7IaWi/OJJJumuoJFQJfDDyO46+hBWsfaVM65TBHq2eoZBhzl9EchxOijpkbRC8SVBQU0w==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "es-errors": "^1.3.0",
        "object-inspect": "^1.13.4"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/side-channel-map": {
      "version": "1.0.1",
      "resolved": "https://registry.npmjs.org/side-channel-map/-/side-channel-map-1.0.1.tgz",
      "integrity": "sha512-VCjCNfgMsby3tTdo02nbjtM/ewra6jPHmpThenkTYh8pG9ucZ/1P8So4u4FGBek/BjpOVsDCMoLA/iuBKIFXRA==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "call-bound": "^1.0.2",
        "es-errors": "^1.3.0",
        "get-intrinsic": "^1.2.5",
        "object-inspect": "^1.13.3"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/side-channel-weakmap": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/side-channel-weakmap/-/side-channel-weakmap-1.0.2.tgz",
      "integrity": "sha512-WPS/HvHQTYnHisLo9McqBHOJk2FkHO/tlpvldyrnem4aeQp4hai3gythswg6p01oSoTl58rcpiFAjF2br2Ak2A==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "call-bound": "^1.0.2",
        "es-errors": "^1.3.0",
        "get-intrinsic": "^1.2.5",
        "object-inspect": "^1.13.3",
        "side-channel-map": "^1.0.1"
      },
      "engines": {
        "node": ">= 0.4"
      },
      "funding": {
        "url": "https://github.com/sponsors/ljharb"
      }
    },
    "node_modules/smart-buffer": {
      "version": "4.2.0",
      "resolved": "https://registry.npmjs.org/smart-buffer/-/smart-buffer-4.2.0.tgz",
      "integrity": "sha512-94hK0Hh8rPqQl2xXc3HsaBoOXKV20MToPkcXvwbISWLEs+64sBq5kFgn2kJDHb1Pry9yrP0dxrCI9RRci7RXKg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 6.0.0",
        "npm": ">= 3.0.0"
      }
    },
    "node_modules/socks": {
      "version": "2.8.11",
      "resolved": "https://registry.npmjs.org/socks/-/socks-2.8.11.tgz",
      "integrity": "sha512-2H/uQ7+SNP0hK16RorTak0mWrFoqo4AnAVGSUl2dT07obgWdWt9grml+VDl1LklgUOPWM4Abo0u86Cvp8vFjYw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "ip-address": "^10.1.1",
        "smart-buffer": "^4.2.0"
      },
      "engines": {
        "node": ">= 10.0.0",
        "npm": ">= 3.0.0"
      }
    },
    "node_modules/socks-proxy-agent": {
      "version": "8.0.5",
      "resolved": "https://registry.npmjs.org/socks-proxy-agent/-/socks-proxy-agent-8.0.5.tgz",
      "integrity": "sha512-HehCEsotFqbPW9sJ8WVYB6UbmIMv7kUUORIF2Nncq4VQvBfNBLibW9YZR5dlYCSUhwcD628pRllm7n+E+YTzJw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "agent-base": "^7.1.2",
        "debug": "^4.3.4",
        "socks": "^2.8.3"
      },
      "engines": {
        "node": ">= 14"
      }
    },
    "node_modules/source-map": {
      "version": "0.6.1",
      "resolved": "https://registry.npmjs.org/source-map/-/source-map-0.6.1.tgz",
      "integrity": "sha512-UjgapumWlbMhkBgzT7Ykc5YXUT46F0iKu8SGXq0bcwP5dz/h0Plj6enJqjz1Zbq2l5WaqYnrVbwWOWMyF3F47g==",
      "dev": true,
      "license": "BSD-3-Clause",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/sshpk": {
      "version": "1.18.0",
      "resolved": "https://registry.npmjs.org/sshpk/-/sshpk-1.18.0.tgz",
      "integrity": "sha512-2p2KJZTSqQ/I3+HX42EpYOa2l3f8Erv8MWKsy2I9uf4wA7yFIkXRffYdsx86y6z4vHtV8u7g+pPlr8/4ouAxsQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "asn1": "~0.2.3",
        "assert-plus": "^1.0.0",
        "bcrypt-pbkdf": "^1.0.0",
        "dashdash": "^1.12.0",
        "ecc-jsbn": "~0.1.1",
        "getpass": "^0.1.1",
        "jsbn": "~0.1.0",
        "safer-buffer": "^2.0.2",
        "tweetnacl": "~0.14.0"
      },
      "bin": {
        "sshpk-conv": "bin/sshpk-conv",
        "sshpk-sign": "bin/sshpk-sign",
        "sshpk-verify": "bin/sshpk-verify"
      },
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/stack-trace": {
      "version": "0.0.9",
      "resolved": "https://registry.npmjs.org/stack-trace/-/stack-trace-0.0.9.tgz",
      "integrity": "sha512-vjUc6sfgtgY0dxCdnc40mK6Oftjo9+2K8H/NG81TMhgL392FtiPA9tn9RLyTxXmTLPJPjF3VyzFp6bsWFLisMQ==",
      "dev": true,
      "engines": {
        "node": "*"
      }
    },
    "node_modules/stream-length": {
      "version": "1.0.2",
      "resolved": "https://registry.npmjs.org/stream-length/-/stream-length-1.0.2.tgz",
      "integrity": "sha512-aI+qKFiwoDV4rsXiS7WRoCt+v2RX1nUj17+KJC5r2gfh5xoSJIfP6Y3Do/HtvesFcTSWthIuJ3l1cvKQY/+nZg==",
      "dev": true,
      "license": "WTFPL",
      "dependencies": {
        "bluebird": "^2.6.2"
      }
    },
    "node_modules/string-width": {
      "version": "4.2.3",
      "resolved": "https://registry.npmjs.org/string-width/-/string-width-4.2.3.tgz",
      "integrity": "sha512-wKyQRQpjJ0sIp62ErSZdGsjMJWsap5oRNihHhu6G7JVO/9jIB6UyevL+tXuOqrng8j/cxKTWyWUwvSTriiZz/g==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "emoji-regex": "^8.0.0",
        "is-fullwidth-code-point": "^3.0.0",
        "strip-ansi": "^6.0.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/strip-ansi": {
      "version": "6.0.1",
      "resolved": "https://registry.npmjs.org/strip-ansi/-/strip-ansi-6.0.1.tgz",
      "integrity": "sha512-Y38VPSHcqkFrCpFnQ9vuSXmquuv5oXOKpGeT6aGrr3o3Gc9AlVa6JBfUSOCnbxGGZF+/0ooI7KrPuUSztUdU5A==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "ansi-regex": "^5.0.1"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/strip-json-comments": {
      "version": "3.1.1",
      "resolved": "https://registry.npmjs.org/strip-json-comments/-/strip-json-comments-3.1.1.tgz",
      "integrity": "sha512-6fPc+R4ihwqP6N/aIv2f1gMH8lOVtWQHoqC4yK6oSDVVocumAsfCqjkXnqiYMhmMwS/mEHLp7Vehlt3ql6lEig==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8"
      },
      "funding": {
        "url": "https://github.com/sponsors/sindresorhus"
      }
    },
    "node_modules/striptags": {
      "version": "3.2.0",
      "resolved": "https://registry.npmjs.org/striptags/-/striptags-3.2.0.tgz",
      "integrity": "sha512-g45ZOGzHDMe2bdYMdIvdAfCQkCTDMGBazSw1ypMowwGIee7ZQ5dU0rBJ8Jqgl+jAKIv4dbeE1jscZq9wid1Tkw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/supports-color": {
      "version": "7.2.0",
      "resolved": "https://registry.npmjs.org/supports-color/-/supports-color-7.2.0.tgz",
      "integrity": "sha512-qpCAvRl9stuOHveKsn7HncJRvv501qIacKzQlO/+Lwxc9+0q2wLyv4Dfvt80/DPn2pqOBsJdDiogXGR9+OvwRw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "has-flag": "^4.0.0"
      },
      "engines": {
        "node": ">=8"
      }
    },
    "node_modules/teleport-javascript": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/teleport-javascript/-/teleport-javascript-1.0.0.tgz",
      "integrity": "sha512-j1llvWVFyEn/6XIFDfX5LAU43DXe0GCt3NfXDwJ8XpRRMkS+i50SAkonAONBy+vxwPFBd50MFU8a2uj8R/ccLg==",
      "dev": true,
      "license": "ISC"
    },
    "node_modules/to-gfm-code-block": {
      "version": "0.1.1",
      "resolved": "https://registry.npmjs.org/to-gfm-code-block/-/to-gfm-code-block-0.1.1.tgz",
      "integrity": "sha512-LQRZWyn8d5amUKnfR9A9Uu7x9ss7Re8peuWR2gkh1E+ildOfv2aF26JpuDg8JtvCduu5+hOrMIH+XstZtnagqg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/to-regex-range": {
      "version": "5.0.1",
      "resolved": "https://registry.npmjs.org/to-regex-range/-/to-regex-range-5.0.1.tgz",
      "integrity": "sha512-65P7iz6X5yEr1cwcgvQxbbIw7Uk3gOy5dIdtZ4rDveLqhrdJP+Li/Hx6tyK0NEb+2GCyneCMJiGqrADCSNk8sQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "is-number": "^7.0.0"
      },
      "engines": {
        "node": ">=8.0"
      }
    },
    "node_modules/to-regex-range/node_modules/is-number": {
      "version": "7.0.0",
      "resolved": "https://registry.npmjs.org/is-number/-/is-number-7.0.0.tgz",
      "integrity": "sha512-41Cifkg6e8TylSpdtTpeLVMqvSBEVzTttHvERD741+pnZ8ANv0004MRL43QKPDlK9cGvNp6NZWZUBlbGXYxxng==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.12.0"
      }
    },
    "node_modules/tweetnacl": {
      "version": "0.14.5",
      "resolved": "https://registry.npmjs.org/tweetnacl/-/tweetnacl-0.14.5.tgz",
      "integrity": "sha512-KXXFFdAbFXY4geFIwoyNK+f5Z1b7swfXABfL7HXCmoIWMKU3dmS26672A4EeQtDzLKy7SXmfBu51JolvEKwtGA==",
      "dev": true,
      "license": "Unlicense"
    },
    "node_modules/typeof-article": {
      "version": "0.1.1",
      "resolved": "https://registry.npmjs.org/typeof-article/-/typeof-article-0.1.1.tgz",
      "integrity": "sha512-Vn42zdX3FhmUrzEmitX3iYyLb+Umwpmv8fkZRIknYh84lmdrwqZA5xYaoKiIj2Rc5i/5wcDrpUmZcbk1U51vTw==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "kind-of": "^3.1.0"
      },
      "engines": {
        "node": ">=4"
      }
    },
    "node_modules/typeof-article/node_modules/kind-of": {
      "version": "3.2.2",
      "resolved": "https://registry.npmjs.org/kind-of/-/kind-of-3.2.2.tgz",
      "integrity": "sha512-NOW9QQXMoZGg/oqnVNoNTTIFEIid1627WCffUBJEdMxYApq7mNE7CpzucIPc+ZQg25Phej7IJSmX3hO+oblOtQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "is-buffer": "^1.1.5"
      },
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/uglify-js": {
      "version": "3.19.3",
      "resolved": "https://registry.npmjs.org/uglify-js/-/uglify-js-3.19.3.tgz",
      "integrity": "sha512-v3Xu+yuwBXisp6QYTcH4UbH+xYJXqnq2m/LtQVWKWzYc1iehYnLixoQDN9FH6/j9/oybfd6W9Ghwkl8+UMKTKQ==",
      "dev": true,
      "license": "BSD-2-Clause",
      "optional": true,
      "bin": {
        "uglifyjs": "bin/uglifyjs"
      },
      "engines": {
        "node": ">=0.8.0"
      }
    },
    "node_modules/underscore": {
      "version": "1.12.1",
      "resolved": "https://registry.npmjs.org/underscore/-/underscore-1.12.1.tgz",
      "integrity": "sha512-hEQt0+ZLDVUMhebKxL4x1BTtDY7bavVofhZ9KZ4aI26X9SRaE+Y3m83XUL1UP2jn8ynjndwCCpEHdUG+9pP1Tw==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/universalify": {
      "version": "0.2.0",
      "resolved": "https://registry.npmjs.org/universalify/-/universalify-0.2.0.tgz",
      "integrity": "sha512-CJ1QgKmNg3CwvAv/kOFmtnEN05f0D/cn9QntgNOQlQF9dgvVTHj3t+8JPdjqawCHk7V/KA+fbUqzZ9XWhcqPUg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">= 4.0.0"
      }
    },
    "node_modules/uri-js": {
      "version": "4.4.1",
      "resolved": "https://registry.npmjs.org/uri-js/-/uri-js-4.4.1.tgz",
      "integrity": "sha512-7rKUyy33Q1yc98pQ1DAmLtwX109F7TIfWlW1Ydo8Wl1ii1SeHieeh0HHfPeL2fMXK6z0s8ecKs9frCuLJvndBg==",
      "dev": true,
      "license": "BSD-2-Clause",
      "dependencies": {
        "punycode": "^2.1.0"
      }
    },
    "node_modules/url-parse": {
      "version": "1.5.10",
      "resolved": "https://registry.npmjs.org/url-parse/-/url-parse-1.5.10.tgz",
      "integrity": "sha512-WypcfiRhfeUP9vvF0j6rw0J3hrWrw6iZv3+22h6iRMJ/8z1Tj6XfLP4DsUix5MhMPnXpiHDoKyoZ/bdCkwBCiQ==",
      "dev": true,
      "license": "MIT",
      "dependencies": {
        "querystringify": "^2.1.1",
        "requires-port": "^1.0.0"
      }
    },
    "node_modules/uuid": {
      "version": "9.0.1",
      "resolved": "https://registry.npmjs.org/uuid/-/uuid-9.0.1.tgz",
      "integrity": "sha512-b+1eJOlsR9K8HJpow9Ok3fiWOWSIcIzXodvv0rQjVoOVNpWMpxf1wZNpt4y9h10odCNrqnYp1OBzRktckBe3sA==",
      "deprecated": "uuid@10 and below is no longer supported.  For ESM codebases, update to uuid@latest.  For CommonJS codebases, use uuid@11 (but be aware this version will likely be deprecated in 2028).",
      "dev": true,
      "funding": [
        "https://github.com/sponsors/broofa",
        "https://github.com/sponsors/ctavan"
      ],
      "license": "MIT",
      "bin": {
        "uuid": "dist/bin/uuid"
      }
    },
    "node_modules/uvm": {
      "version": "2.1.1",
      "resolved": "https://registry.npmjs.org/uvm/-/uvm-2.1.1.tgz",
      "integrity": "sha512-BZ5w8adTpNNr+zczOBRpaX/hH8UPKAf7fmCnidrcsqt3bn8KT9bDIfuS7hgRU9RXgiN01su2pwysBONY6w8W5w==",
      "dev": true,
      "license": "Apache-2.0",
      "dependencies": {
        "flatted": "3.2.6"
      },
      "engines": {
        "node": ">=10"
      }
    },
    "node_modules/verror": {
      "version": "1.10.0",
      "resolved": "https://registry.npmjs.org/verror/-/verror-1.10.0.tgz",
      "integrity": "sha512-ZZKSmDAEFOijERBLkmYfJ+vmk3w+7hOLYDNkRCuRuMJGEmqYNCNLyBBFwWKVMhfwaEF3WOd0Zlw86U/WC/+nYw==",
      "dev": true,
      "engines": [
        "node >=0.6.0"
      ],
      "license": "MIT",
      "dependencies": {
        "assert-plus": "^1.0.0",
        "core-util-is": "1.0.2",
        "extsprintf": "^1.2.0"
      }
    },
    "node_modules/word-wrap": {
      "version": "1.2.5",
      "resolved": "https://registry.npmjs.org/word-wrap/-/word-wrap-1.2.5.tgz",
      "integrity": "sha512-BN22B5eaMMI9UMtjrGd5g5eCYPpCPDUy0FJXbYsaT5zYxjFOckS53SQDE3pWkVoWpHXVb3BrYcEN4Twa55B5cA==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=0.10.0"
      }
    },
    "node_modules/wordwrap": {
      "version": "1.0.0",
      "resolved": "https://registry.npmjs.org/wordwrap/-/wordwrap-1.0.0.tgz",
      "integrity": "sha512-gvVzJFlPycKc5dZN4yPkP8w7Dc37BtP1yczEneOb4uq34pXZcvrtRTmWV8W+Ume+XCxKgbjM+nevkyFPMybd4Q==",
      "dev": true,
      "license": "MIT"
    },
    "node_modules/xmlbuilder": {
      "version": "15.1.1",
      "resolved": "https://registry.npmjs.org/xmlbuilder/-/xmlbuilder-15.1.1.tgz",
      "integrity": "sha512-yMqGBqtXyeN1e3TGYvgNgDVZ3j84W4cwkOXQswghol6APgZWaff9lnbvN7MHYJOiXsvGPXtjTYJEiC9J2wv9Eg==",
      "dev": true,
      "license": "MIT",
      "engines": {
        "node": ">=8.0"
      }
    },
    "node_modules/yallist": {
      "version": "4.0.0",
      "resolved": "https://registry.npmjs.org/yallist/-/yallist-4.0.0.tgz",
      "integrity": "sha512-3wdGidZyq5PB084XLES5TpOSRA3wjXAlIWMhum2kRcv/41Sn2emQ0dycQW4uZXLejwKvg6EsvbdlVL+FYEct7A==",
      "dev": true,
      "license": "ISC"
    }
  }
}

````

### tools/api-environment.mjs

````text
import fs from 'node:fs/promises';
import { openSync, closeSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash, randomUUID } from 'node:crypto';
import { spawn, execFileSync } from 'node:child_process';
import net from 'node:net';
import { setTimeout as sleep } from 'node:timers/promises';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const local = path.join(root, '.local');
const runtime = path.join(local, 'sut', 'backend');
const source = path.join(root, 'eshop-sut', 'backend');
const stateFile = path.join(local, 'runtime-state.json');
const privateFile = path.join(local, 'fixtures.private.json');
const fixtureMarker = path.join(local, 'fixtures-in-progress.json');
const baseUrl = 'http://127.0.0.1:3000';
const publicFiles = ['server.js', 'database.js', 'package.json', 'package-lock.json'];
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const readJson = async file => JSON.parse(await fs.readFile(file, 'utf8'));
const writeJson = async (file, value) => {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(value, null, 2) + '\n', { mode: 0o600 });
};
const studentId = String(process.env.STUDENT_ID || (await readJson(path.join(root, 'docs/progress.json'))).student.student_id || '');
if (!studentId) throw new Error('Student ID must be configured');

async function safeLocal() {
  for (const folder of [local, path.join(local, 'sut'), runtime]) {
    try { if ((await fs.lstat(folder)).isSymbolicLink()) throw new Error('Runtime folders must not be symlinks'); }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
  }
  await fs.mkdir(runtime, { recursive: true });
  const actual = await fs.realpath(runtime);
  if (actual.toLowerCase() !== runtime.toLowerCase()) throw new Error('Runtime path resolves outside the expected workspace');
}

async function verifySource() {
  const baseline = await readJson(path.join(root, 'docs/sut-baseline.json'));
  const revision = await readJson(path.join(root, 'docs/sut-revision.json'));
  const byPath = new Map(revision.files.map(item => [item.path, item.git_blob_sha256]));
  const head = execFileSync('git', ['-C', path.join(root, 'eshop-sut'), 'rev-parse', 'HEAD'], { encoding: 'utf8', windowsHide: true }).trim();
  if (head !== revision.commit) throw new Error('SUT revision differs from the pinned baseline');
  for (const item of baseline.files) {
    const actual = hash(await fs.readFile(path.join(root, item.path)));
    if (actual !== item.sha256 && actual !== byPath.get(item.path)) throw new Error(`SUT source changed: ${item.path}`);
  }
  return { checkedFiles: baseline.files.length, unchanged: true, revision: head, acceptedRepresentations: 'original audited worktree or exact upstream Git blob' };
}

function identity(pid) {
  if (!Number.isSafeInteger(pid) || pid < 1) return null;
  try {
    if (process.platform === 'win32') {
      const script = `$p=Get-CimInstance Win32_Process -Filter 'ProcessId = ${pid}'; if ($p) { $p | Select-Object ProcessId,CommandLine,CreationDate | ConvertTo-Json -Compress }`;
      const text = execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script], { encoding: 'utf8', windowsHide: true, timeout: 10000 }).trim();
      return text ? JSON.parse(text) : null;
    }
    return { CommandLine: execFileSync('ps', ['-p', String(pid), '-o', 'args='], { encoding: 'utf8' }).trim() };
  } catch { return null; }
}

async function ownedState() {
  let state;
  try { state = await readJson(stateFile); } catch (error) { if (error.code === 'ENOENT') return null; throw error; }
  const current = identity(state.pid);
  if (!current) return null;
  const expected = path.join(runtime, 'server.js').replaceAll('\\', '/').toLowerCase();
  const command = String(current.CommandLine || '').replaceAll('\\', '/').toLowerCase();
  if (state.server !== path.join(runtime, 'server.js') || !command.includes(expected)) throw new Error('PID is not the owned runtime server; refusing to control it');
  return state;
}

async function portFree() {
  return new Promise(resolve => {
    const server = net.createServer();
    server.once('error', () => resolve(false));
    server.listen(3000, '127.0.0.1', () => server.close(() => resolve(true)));
  });
}

async function request(method, route, body, token) {
  const headers = { 'X-Student-Id': studentId };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(baseUrl + route, { method, headers, body: body === undefined ? undefined : JSON.stringify(body), signal: AbortSignal.timeout(5000) });
  const data = await response.json();
  if (!response.ok) throw new Error(`Environment support request failed: ${method} ${route}, HTTP ${response.status}`);
  return { status: response.status, data };
}

async function prepare() {
  await safeLocal();
  await verifySource();
  if (await ownedState()) throw new Error('Stop the owned runtime before prepare');
  for (const name of publicFiles) await fs.copyFile(path.join(source, name), path.join(runtime, name));
  return { runtime: path.relative(root, runtime), copiedSourceFiles: publicFiles, databaseCopiedFromSource: false };
}

async function start() {
  await safeLocal();
  const existing = await ownedState();
  if (existing) return { alreadyRunning: true, pid: existing.pid, baseUrl };
  await verifySource();
  if (!await portFree()) throw new Error('Port 3000 is occupied by another process; no process was stopped');
  for (const name of publicFiles) {
    if (hash(await fs.readFile(path.join(source, name))) !== hash(await fs.readFile(path.join(runtime, name)))) throw new Error(`Runtime source does not match original: ${name}`);
  }
  const logDir = path.join(local, 'logs');
  await fs.mkdir(logDir, { recursive: true });
  const stamp = Date.now();
  const stdout = openSync(path.join(logDir, `server-${stamp}.stdout.log`), 'a');
  const stderr = openSync(path.join(logDir, `server-${stamp}.stderr.log`), 'a');
  const child = spawn(process.execPath, [path.join(runtime, 'server.js')], { cwd: runtime, detached: true, windowsHide: true, stdio: ['ignore', stdout, stderr] });
  let exited = false;
  child.once('exit', () => { exited = true; });
  closeSync(stdout); closeSync(stderr);
  child.on('error', error => console.error('Runtime spawn failed:', error.message));
  await new Promise((resolve, reject) => { child.once('spawn', resolve); child.once('error', reject); });
  child.unref();
  const state = { pid: child.pid, server: path.join(runtime, 'server.js'), instanceId: randomUUID(), startedAt: new Date().toISOString(), baseUrl, resetOnEveryStart: true };
  await writeJson(stateFile, state);
  await fs.rm(privateFile, { force: true });
  await fs.rm(fixtureMarker, { force: true });
  for (let i = 0; i < 50; i++) {
    if (exited) throw new Error('Owned backend exited before readiness; inspect .local/logs');
    try {
      const products = await request('GET', '/api/products');
      const categories = await request('GET', '/api/categories');
      if (Array.isArray(products.data) && products.data.length >= 5 && categories.data.length >= 3) return { ...state, ready: true };
    } catch { /* database initialization may still be queued */ }
    await sleep(200);
  }
  await stop();
  throw new Error('Backend did not become ready; inspect .local/logs');
}

async function stop() {
  await safeLocal();
  const state = await ownedState();
  if (!state) return { stopped: false, reason: 'Owned server is not running' };
  process.kill(state.pid, 'SIGTERM');
  for (let i = 0; i < 10; i++) { if (!identity(state.pid)) break; await sleep(200); }
  if (identity(state.pid)) throw new Error('Owned server has not stopped');
  await fs.rm(stateFile, { force: true });
  await fs.rm(privateFile, { force: true });
  return { stopped: true, pid: state.pid };
}

async function fixtures() {
  const state = await ownedState();
  if (!state) throw new Error('Start the isolated server first');
  const password = 'Hw06User123!';
  async function login(email, pwd) {
    const { data } = await request('POST', '/api/login', { email, password: pwd });
    return { id: data.user.id, role: data.user.role, email, token: data.token };
  }
  try {
    const saved = await readJson(privateFile);
    if (saved.instanceId === state.instanceId) {
      await writePrivateEnvironment(saved);
      return { reused: true, instanceId: state.instanceId, public: saved.public };
    }
  } catch (error) { if (error.code !== 'ENOENT') throw error; }
  const admin = await login('admin@eshop.com', 'Admin123!');
  try {
    await fs.access(fixtureMarker);
    throw new Error('Previous fixture setup was incomplete; use env:reset');
  } catch (error) { if (error.code !== 'ENOENT') throw error; }
  await writeJson(fixtureMarker, { instanceId: state.instanceId });
  for (const [name, email] of [['HW06 User A', 'hw06-a@example.test'], ['HW06 User B', 'hw06-b@example.test']]) await request('POST', '/api/register', { name, email, password });
  const userA = await login('hw06-a@example.test', password);
  const userB = await login('hw06-b@example.test', password);
  if (admin.role !== 'admin' || userA.role !== 'user' || userB.role !== 'user') throw new Error('Fixture roles do not match the required contexts');
  const { data: categories } = await request('GET', '/api/categories');
  const categoryId = categories[0].id;
  async function product(name) {
    const body = { name, price: 100000, description: 'Isolated HW06 fixture', imageUrl: '', category_id: categoryId };
    const { data } = await request('POST', '/api/products', body, admin.token);
    if (!data.id) throw new Error('Fixture creation returned no product ID');
    return { id: data.id, ...body };
  }
  const target = await product('HW06 C15 target');
  const control = await product('HW06 C15 control');
  await request('POST', '/api/cart', { id: target.id, name: target.name, price: target.price, quantity: 2 }, userA.token);
  await request('GET', '/api/users/me', undefined, userA.token);
  await request('GET', '/api/users/me', undefined, userB.token);
  const publicData = { users: { admin: { id: admin.id, role: admin.role }, userA: { id: userA.id, role: userA.role }, userB: { id: userB.id, role: userB.role } }, categoryId, targetProductId: target.id, controlProductId: control.id, cart: { owner: 'userA', productId: target.id, quantity: 2, nominalTotal: target.price * 2 }, ordersCreated: 0 };
  const saved = { instanceId: state.instanceId, admin, userA, userB, target, control, public: publicData };
  await writeJson(privateFile, saved);
  await writePrivateEnvironment(saved);
  await fs.rm(fixtureMarker, { force: true });
  return { instanceId: state.instanceId, public: publicData, privateSessionFile: '.local/fixtures.private.json' };
}

async function writePrivateEnvironment(saved) {
  const environment = await readJson(path.join(root, 'tools/postman-environment.template.json'));
  environment.name = `HW06 local private — ${saved.instanceId}`;
  const values = { baseUrl, studentId, adminToken: saved.admin.token, userAToken: saved.userA.token, userBToken: saved.userB.token, targetProductId: saved.target.id, controlProductId: saved.control.id, categoryId: saved.public.categoryId };
  for (const item of environment.values) item.value = String(values[item.key] ?? '');
  await writeJson(path.join(local, 'postman-environment.private.json'), environment);
}

async function status() {
  const state = await ownedState();
  let ready = false;
  if (state) { try { ready = Array.isArray((await request('GET', '/api/products')).data); } catch { /* report not ready */ } }
  return { running: Boolean(state), ready, pid: state?.pid ?? null, baseUrl, source: await verifySource() };
}

async function smoke() {
  if (!(await status()).ready) throw new Error('Backend is not ready');
  const { createRequire } = await import('node:module');
  const require = createRequire(path.join(root, 'package.json'));
  const newman = require('newman');
  const collection = await readJson(path.join(root, 'tools/environment-smoke.postman_collection.json'));
  const output = path.join(root, 'evidence', 'environment');
  await fs.mkdir(output, { recursive: true });
  const result = await new Promise((resolve, reject) => newman.run({ collection, envVar: [{ key: 'baseUrl', value: baseUrl }, { key: 'studentId', value: studentId }], reporters: ['cli', 'json', 'htmlextra'], reporter: { json: { export: path.join(output, 'newman-smoke.json') }, htmlextra: { export: path.join(output, 'newman-smoke.html'), title: 'HW06 phase 1 infrastructure smoke — not the final API suite' } } }, (error, summary) => error ? reject(error) : resolve(summary)));
  const failures = result.run.failures.length;
  await writeJson(path.join(output, 'smoke-summary.json'), { purpose: 'Phase 1 infrastructure only', formalHw06TestCases: 0, executedAt: new Date().toISOString(), baseUrl, studentId, requests: result.run.stats.requests.total, assertions: result.run.stats.assertions.total, failures, source: await verifySource() });
  if (failures) throw new Error(`Infrastructure smoke failed: ${failures}`);
  return { infrastructureRequests: result.run.stats.requests.total, assertions: result.run.stats.assertions.total, failures, reports: 'evidence/environment/' };
}

const actions = { prepare, start, stop, fixtures, status, smoke, 'verify-source': verifySource, reset: async () => { await stop(); await prepare(); await start(); return fixtures(); } };
const action = process.argv[2];
if (!actions[action]) { console.error('Use prepare|start|stop|fixtures|status|smoke|reset|verify-source'); process.exitCode = 2; }
else {
  try { console.log(JSON.stringify(await actions[action](), null, 2)); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}

````

### tools/verify-environment.mjs

````text
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const reportDir = path.join(root, 'evidence/environment');
await fs.mkdir(reportDir, { recursive: true });
const commands = [];
const options = { cwd: root, encoding: 'utf8', windowsHide: true, timeout: 60000 };
function capture(program, args) {
  const stdout = execFileSync(program, args, options);
  commands.push({ program: path.basename(program), args, stdout, exitCode: 0 });
  return stdout.trim();
}
function runAction(action) { return JSON.parse(capture(process.execPath, ['tools/api-environment.mjs', action])); }
const before = runAction('status');
if (!before.running || !before.ready) throw new Error('Owned backend must be ready');
const first = runAction('fixtures');
const second = runAction('fixtures');
if (!first.reused || !second.reused || first.instanceId !== second.instanceId) throw new Error('Fixtures were not reused as expected');
let prepareRefused = false;
try { execFileSync(process.execPath, ['tools/api-environment.mjs', 'prepare'], { ...options, stdio: ['ignore', 'pipe', 'pipe'] }); }
catch (error) { prepareRefused = error.status === 1 && String(error.stderr).includes('Stop the owned runtime'); }
if (!prepareRefused) throw new Error('Prepare did not protect the running server');

const repo = JSON.parse(capture('gh', ['repo', 'view', 'vhthawng/software-testing-hw06', '--json', 'nameWithOwner,visibility,url,defaultBranchRef']));
const localHead = capture('git', ['rev-parse', 'HEAD']);
const remote = capture('git', ['ls-remote', 'origin', 'HEAD', 'refs/heads/main']);
const ignoredCandidates = ['.local/fixtures.private.json', '.local/postman-environment.private.json', '.local/sut/backend/database.sqlite', 'node_modules/newman/package.json', 'audit-evidence/backups/test.md'];
const ignored = capture('git', ['check-ignore', '--', ...ignoredCandidates]).split(/\r?\n/);
if (ignoredCandidates.some(file => !ignored.includes(file))) throw new Error('A private/runtime path is not ignored');

const require = createRequire(path.join(root, 'package.json'));
const backendRequire = createRequire(path.join(root, '.local/sut/backend/package.json'));
const npmVersion = process.platform === 'win32' ? capture(process.execPath, [path.join(path.dirname(process.execPath), 'node_modules/npm/bin/npm-cli.js'), '--version']) : capture('npm', ['--version']);
const versions = { node: process.version, npm: npmVersion, postmanCli: capture('postman', ['--version']), newman: require('newman/package.json').version, htmlReporter: require('newman-reporter-htmlextra/package.json').version, sqlite3: backendRequire('sqlite3/package.json').version, sqliteLibrary: backendRequire('sqlite3').VERSION };
const smoke = capture(process.execPath, ['tools/api-environment.mjs', 'smoke']);
await fs.writeFile(path.join(reportDir, 'newman-smoke-console.txt'), smoke);
const smokeSummary = JSON.parse(await fs.readFile(path.join(reportDir, 'smoke-summary.json'), 'utf8'));
const rawNewman = JSON.parse(await fs.readFile(path.join(reportDir, 'newman-smoke.json'), 'utf8'));
if (!rawNewman.run.executions[0].request.header.some(h => h.key.toLowerCase() === 'x-student-id' && h.value === '23120355')) throw new Error('Student header missing from actual Newman execution');

const listed = (capture('git', ['ls-files', '--cached', '-z']) + capture('git', ['ls-files', '--others', '--exclude-standard', '-z'])).split('\0').filter(Boolean);
const expanded = [];
for (const relative of listed) {
  if ((await fs.stat(path.join(root, relative))).isDirectory()) {
    if (relative.replaceAll('\\', '/').replace(/\/$/, '') !== 'eshop-sut') throw new Error(`Unexpected nested directory candidate: ${relative}`);
    for (const file of capture('git', ['-C', 'eshop-sut', 'ls-files', '-z']).split('\0').filter(Boolean)) expanded.push('eshop-sut/' + file);
  } else expanded.push(relative);
}
const candidates = [...new Set(expanded)];
const privateData = JSON.parse(await fs.readFile(path.join(root, '.local/fixtures.private.json'), 'utf8'));
for (const relative of candidates) {
  const raw = await fs.readFile(path.join(root, relative));
  for (const actor of ['admin', 'userA', 'userB']) {
    if (raw.includes(Buffer.from(privateData[actor].token))) throw new Error(`A live fixture token appears in a public candidate: ${relative}`);
  }
}
const result = { recordedAt: new Date().toISOString(), purpose: 'Phase 1 environment verification; not assignment test execution', baseUrl: before.baseUrl, studentId: smokeSummary.studentId, versions, repository: repo, git: { localHead, originRefs: remote, phase0PresentOnOrigin: remote.includes(localHead) }, source: before.source, runtime: { running: true, ready: true, instanceId: first.instanceId, resetOnStart: true, fixturesReused: true, prepareRunningServerRefused: true }, publicFixture: first.public, ignoreVerified: ignoredCandidates, publicCandidatesScannedForLiveFixtureTokens: candidates.length, formalHw06TestCases: 0, infrastructureSmoke: smokeSummary, manualChecks: { postmanWorkspaceImport: 'PENDING_STUDENT', screenshotStudentHeader: 'PENDING_STUDENT_IN_TEST_EXECUTION_PHASE' } };
await fs.writeFile(path.join(reportDir, 'phase-01-verification.json'), JSON.stringify(result, null, 2) + '\n');
await fs.writeFile(path.join(reportDir, 'phase-01-command-results.json'), JSON.stringify(commands, null, 2) + '\n');
console.log(JSON.stringify({ repository: repo, source: before.source, infrastructureSmoke: { requests: smokeSummary.requests, assertions: smokeSummary.assertions, failures: smokeSummary.failures }, fixturesReused: true, publicCandidatesScanned: candidates.length, formalHw06TestCases: 0 }, null, 2));

````

### tools/environment-smoke.postman_collection.json

````text
{
  "info": {
    "name": "HW06 infrastructure smoke — not the assignment test suite",
    "description": "Phase 1 only: verify transport, StudentID header and Newman reporters. This is not counted among the >=35 designed cases per selected API.",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "event": [{
    "listen": "prerequest",
    "script": { "type": "text/javascript", "exec": [
      "const studentId = pm.variables.get('studentId');",
      "if (!studentId) throw new Error('studentId is required');",
      "pm.request.headers.upsert({key: 'X-Student-Id', value: String(studentId)});",
      "console.log('INFRA X-Student-Id:', studentId);"
    ] }
  }],
  "item": [{
    "name": "INFRA-01: backend GET products handshake",
    "request": { "method": "GET", "header": [{ "key": "X-Student-Id", "value": "{{studentId}}" }], "url": "{{baseUrl}}/api/products" },
    "event": [{ "listen": "test", "script": { "type": "text/javascript", "exec": [
      "pm.test('Infrastructure endpoint responds', function () { pm.response.to.have.status(200); });",
      "pm.test('JSON transport is readable', function () { pm.expect(pm.response.json()).to.be.an('array'); });"
    ] } }]
  }]
}

````

### tools/postman-environment.template.json

````text
{
  "name": "HW06 local — public template without session tokens",
  "values": [
    { "key": "baseUrl", "value": "http://127.0.0.1:3000", "enabled": true },
    { "key": "studentId", "value": "23120355", "enabled": true },
    { "key": "adminToken", "value": "", "type": "secret", "enabled": true },
    { "key": "userAToken", "value": "", "type": "secret", "enabled": true },
    { "key": "userBToken", "value": "", "type": "secret", "enabled": true },
    { "key": "targetProductId", "value": "", "enabled": true },
    { "key": "controlProductId", "value": "", "enabled": true },
    { "key": "categoryId", "value": "", "enabled": true }
  ],
  "_postman_variable_scope": "environment"
}

````

<a id="a15"></a>
## A15

### evidence/environment/phase-01-verification.json

````text
{
  "recordedAt": "2026-12-07T12:24:20.200Z",
  "purpose": "Phase 1 environment verification; not assignment test execution",
  "baseUrl": "http://127.0.0.1:3000",
  "studentId": "23120355",
  "versions": {
    "node": "v24.20.0",
    "npm": "11.19.0",
    "postmanCli": "1.75.0",
    "newman": "6.2.3",
    "htmlReporter": "1.23.1",
    "sqlite3": "6.0.1",
    "sqliteLibrary": "3.52.0"
  },
  "repository": {
    "defaultBranchRef": {
      "name": "main"
    },
    "nameWithOwner": "vhthawng/software-testing-hw06",
    "url": "https://github.com/vhthawng/software-testing-hw06",
    "visibility": "PUBLIC"
  },
  "git": {
    "localHead": "729f896f7c8e43a1bb69b17db1c003e00aad330a",
    "originRefs": "729f896f7c8e43a1bb69b17db1c003e00aad330a\tHEAD\n729f896f7c8e43a1bb69b17db1c003e00aad330a\trefs/heads/main",
    "phase0PresentOnOrigin": true
  },
  "source": {
    "checkedFiles": 66,
    "unchanged": true,
    "revision": "85af3ba875c88283615e22cb108f13e2fccaf0e9",
    "acceptedRepresentations": "original audited worktree or exact upstream Git blob"
  },
  "runtime": {
    "running": true,
    "ready": true,
    "instanceId": "c51c58d8-6a48-4e8d-abed-1c7e106f535a",
    "resetOnStart": true,
    "fixturesReused": true,
    "prepareRunningServerRefused": true
  },
  "publicFixture": {
    "users": {
      "admin": {
        "id": 1,
        "role": "admin"
      },
      "userA": {
        "id": 3,
        "role": "user"
      },
      "userB": {
        "id": 4,
        "role": "user"
      }
    },
    "categoryId": 1,
    "targetProductId": 6,
    "controlProductId": 7,
    "cart": {
      "owner": "userA",
      "productId": 6,
      "quantity": 2,
      "nominalTotal": 200000
    },
    "ordersCreated": 0
  },
  "ignoreVerified": [
    ".local/fixtures.private.json",
    ".local/postman-environment.private.json",
    ".local/sut/backend/database.sqlite",
    "node_modules/newman/package.json",
    "audit-evidence/backups/test.md"
  ],
  "publicCandidatesScannedForLiveFixtureTokens": 139,
  "formalHw06TestCases": 0,
  "infrastructureSmoke": {
    "purpose": "Phase 1 infrastructure only",
    "formalHw06TestCases": 0,
    "executedAt": "2026-12-07T12:24:19.699Z",
    "baseUrl": "http://127.0.0.1:3000",
    "studentId": "23120355",
    "requests": 1,
    "assertions": 2,
    "failures": 0,
    "source": {
      "checkedFiles": 66,
      "unchanged": true,
      "revision": "85af3ba875c88283615e22cb108f13e2fccaf0e9",
      "acceptedRepresentations": "original audited worktree or exact upstream Git blob"
    }
  },
  "manualChecks": {
    "postmanWorkspaceImport": "PENDING_STUDENT",
    "screenshotStudentHeader": "PENDING_STUDENT_IN_TEST_EXECUTION_PHASE"
  }
}

````

### evidence/environment/phase-01-command-results.json

````text
[
  {
    "program": "node.exe",
    "args": [
      "tools/api-environment.mjs",
      "status"
    ],
    "stdout": "{\n  \"running\": true,\n  \"ready\": true,\n  \"pid\": 24780,\n  \"baseUrl\": \"http://127.0.0.1:3000\",\n  \"source\": {\n    \"checkedFiles\": 66,\n    \"unchanged\": true,\n    \"revision\": \"85af3ba875c88283615e22cb108f13e2fccaf0e9\",\n    \"acceptedRepresentations\": \"original audited worktree or exact upstream Git blob\"\n  }\n}\n",
    "exitCode": 0
  },
  {
    "program": "node.exe",
    "args": [
      "tools/api-environment.mjs",
      "fixtures"
    ],
    "stdout": "{\n  \"reused\": true,\n  \"instanceId\": \"c51c58d8-6a48-4e8d-abed-1c7e106f535a\",\n  \"public\": {\n    \"users\": {\n      \"admin\": {\n        \"id\": 1,\n        \"role\": \"admin\"\n      },\n      \"userA\": {\n        \"id\": 3,\n        \"role\": \"user\"\n      },\n      \"userB\": {\n        \"id\": 4,\n        \"role\": \"user\"\n      }\n    },\n    \"categoryId\": 1,\n    \"targetProductId\": 6,\n    \"controlProductId\": 7,\n    \"cart\": {\n      \"owner\": \"userA\",\n      \"productId\": 6,\n      \"quantity\": 2,\n      \"nominalTotal\": 200000\n    },\n    \"ordersCreated\": 0\n  }\n}\n",
    "exitCode": 0
  },
  {
    "program": "node.exe",
    "args": [
      "tools/api-environment.mjs",
      "fixtures"
    ],
    "stdout": "{\n  \"reused\": true,\n  \"instanceId\": \"c51c58d8-6a48-4e8d-abed-1c7e106f535a\",\n  \"public\": {\n    \"users\": {\n      \"admin\": {\n        \"id\": 1,\n        \"role\": \"admin\"\n      },\n      \"userA\": {\n        \"id\": 3,\n        \"role\": \"user\"\n      },\n      \"userB\": {\n        \"id\": 4,\n        \"role\": \"user\"\n      }\n    },\n    \"categoryId\": 1,\n    \"targetProductId\": 6,\n    \"controlProductId\": 7,\n    \"cart\": {\n      \"owner\": \"userA\",\n      \"productId\": 6,\n      \"quantity\": 2,\n      \"nominalTotal\": 200000\n    },\n    \"ordersCreated\": 0\n  }\n}\n",
    "exitCode": 0
  },
  {
    "program": "gh",
    "args": [
      "repo",
      "view",
      "vhthawng/software-testing-hw06",
      "--json",
      "nameWithOwner,visibility,url,defaultBranchRef"
    ],
    "stdout": "{\"defaultBranchRef\":{\"name\":\"main\"},\"nameWithOwner\":\"vhthawng/software-testing-hw06\",\"url\":\"https://github.com/vhthawng/software-testing-hw06\",\"visibility\":\"PUBLIC\"}\n",
    "exitCode": 0
  },
  {
    "program": "git",
    "args": [
      "rev-parse",
      "HEAD"
    ],
    "stdout": "729f896f7c8e43a1bb69b17db1c003e00aad330a\n",
    "exitCode": 0
  },
  {
    "program": "git",
    "args": [
      "ls-remote",
      "origin",
      "HEAD",
      "refs/heads/main"
    ],
    "stdout": "729f896f7c8e43a1bb69b17db1c003e00aad330a\tHEAD\n729f896f7c8e43a1bb69b17db1c003e00aad330a\trefs/heads/main\n",
    "exitCode": 0
  },
  {
    "program": "git",
    "args": [
      "check-ignore",
      "--",
      ".local/fixtures.private.json",
      ".local/postman-environment.private.json",
      ".local/sut/backend/database.sqlite",
      "node_modules/newman/package.json",
      "audit-evidence/backups/test.md"
    ],
    "stdout": ".local/fixtures.private.json\n.local/postman-environment.private.json\n.local/sut/backend/database.sqlite\nnode_modules/newman/package.json\naudit-evidence/backups/test.md\n",
    "exitCode": 0
  },
  {
    "program": "node.exe",
    "args": [
      "C:\\Program Files\\nodejs\\node_modules\\npm\\bin\\npm-cli.js",
      "--version"
    ],
    "stdout": "11.19.0\n",
    "exitCode": 0
  },
  {
    "program": "postman",
    "args": [
      "--version"
    ],
    "stdout": "1.75.0\n",
    "exitCode": 0
  },
  {
    "program": "node.exe",
    "args": [
      "tools/api-environment.mjs",
      "smoke"
    ],
    "stdout": "newman\n\nHW06 infrastructure smoke — not the assignment test suite\n\n→ INFRA-01: backend GET products handshake\n  ┌\n  │ 'INFRA X-Student-Id:', '23120355'\n  └\n  GET http://127.0.0.1:3000/api/products [200 OK, 1.47kB, 64ms]\n  √  Infrastructure endpoint responds\n  √  JSON transport is readable\n\n┌─────────────────────────┬──────────────────┬──────────────────┐\n│                         │         executed │           failed │\n├─────────────────────────┼──────────────────┼──────────────────┤\n│              iterations │                1 │                0 │\n├─────────────────────────┼──────────────────┼──────────────────┤\n│                requests │                1 │                0 │\n├─────────────────────────┼──────────────────┼──────────────────┤\n│            test-scripts │                1 │                0 │\n├─────────────────────────┼──────────────────┼──────────────────┤\n│      prerequest-scripts │                1 │                0 │\n├─────────────────────────┼──────────────────┼──────────────────┤\n│              assertions │                2 │                0 │\n├─────────────────────────┴──────────────────┴──────────────────┤\n│ total run duration: 167ms                                     │\n├───────────────────────────────────────────────────────────────┤\n│ total data received: 1.2kB (approx)                           │\n├───────────────────────────────────────────────────────────────┤\n│ average response time: 64ms [min: 64ms, max: 64ms, s.d.: 0µs] │\n└───────────────────────────────────────────────────────────────┘\n{\n  \"infrastructureRequests\": 1,\n  \"assertions\": 2,\n  \"failures\": 0,\n  \"reports\": \"evidence/environment/\"\n}\n",
    "exitCode": 0
  },
  {
    "program": "git",
    "args": [
      "ls-files",
      "--cached",
      "-z"
    ],
    "stdout": "2026.HW06.API Testing_En.pdf\u0000README.md\u0000docs/HW06-PLAN.md\u0000docs/phase-00-review.json\u0000docs/phase-00-scope.md\u0000docs/progress.json\u0000docs/requirements-checklist.md\u0000docs/sut-baseline.json\u0000",
    "exitCode": 0
  },
  {
    "program": "git",
    "args": [
      "ls-files",
      "--others",
      "--exclude-standard",
      "-z"
    ],
    "stdout": ".agents/skills/ai-audit-log/SKILL.md\u0000.agents/skills/ai-audit-log/references/format.md\u0000.agents/skills/ai-audit-log/scripts/external_format.py\u0000.agents/skills/ai-audit-log/scripts/legacy_format.py\u0000.agents/skills/ai-audit-log/scripts/sync_audit.py\u0000.agents/skills/ai-audit-log/scripts/test_sync_audit.py\u0000.agents/skills/api-test-generator/SKILL.md\u0000.agents/skills/api-test-generator/references/contract.md\u0000.agents/skills/api-test-generator/references/review-and-export.md\u0000.agents/skills/api-test-generator/references/workflow.md\u0000.agents/skills/decision-table-testing/SKILL.md\u0000.agents/skills/decision-table-testing/references/method.md\u0000.agents/skills/domain-testing/SKILL.md\u0000.agents/skills/domain-testing/references/boundary-rules.md\u0000.agents/skills/domain-testing/references/domain-types.md\u0000.agents/skills/domain-testing/references/report-template.md\u0000.agents/skills/domain-testing/references/risk-based-testing.md\u0000.agents/skills/response-schema-testing/SKILL.md\u0000.agents/skills/response-schema-testing/references/schema-rules.md\u0000.agents/skills/security-testing/SKILL.md\u0000.agents/skills/security-testing/references/analysis-guide.md\u0000.agents/skills/state-transition-testing/SKILL.md\u0000.agents/skills/state-transition-testing/references/method.md\u0000.gitattributes\u0000.gitignore\u0000.gitmodules\u0000AGENTS.md\u0000AI-Audit-Report.md\u0000audit-evidence/artifact-manifest.json\u0000audit-evidence/attachments/image-9c071236c3f894d46e0abbe89604e28b3ce872cb0970b3097deedd02df7701f8.png\u0000audit-evidence/checks.md\u0000audit-evidence/conversation-records.json\u0000audit-evidence/conversation.jsonl\u0000audit-evidence/conversation.md\u0000audit-evidence/live-conversation.md\u0000audit-evidence/logger-artifact-manifest.json\u0000audit-evidence/logger-outputs.md\u0000audit-evidence/logger-validation.json\u0000audit-evidence/logger-validation.txt\u0000audit-evidence/phase-00-artifact-manifest.json\u0000audit-evidence/phase-00-commit.json\u0000audit-evidence/phase-00-outputs.md\u0000audit-evidence/phase-00-reading-update.json\u0000audit-evidence/phase-00-reading-update.md\u0000audit-evidence/skill-outputs.md\u0000audit-evidence/student-review.json\u0000audit-evidence/student-review.md\u0000audit-evidence/sync-manifest.json\u0000audit-evidence/verdict-update.json\u0000docs/sut-revision.json\u0000eshop-sut/\u0000evidence/environment/newman-smoke-console.txt\u0000evidence/environment/newman-smoke.html\u0000evidence/environment/newman-smoke.json\u0000evidence/environment/smoke-summary.json\u0000package-lock.json\u0000package.json\u0000resources/S05_Decision Table Testing.pdf\u0000resources/S06.1_State Transition Tesing.pdf\u0000template/[AI-02] - FIT@HCMUS - AI Audit Report_Vn.md\u0000test-diagram.excalidraw\u0000test-diagram.png\u0000tools/api-environment.mjs\u0000tools/environment-smoke.postman_collection.json\u0000tools/postman-environment.template.json\u0000tools/verify-environment.mjs\u0000",
    "exitCode": 0
  },
  {
    "program": "git",
    "args": [
      "-C",
      "eshop-sut",
      "ls-files",
      "-z"
    ],
    "stdout": "README.md\u0000api_specification.md\u0000backend/database.js\u0000backend/database.sqlite\u0000backend/package-lock.json\u0000backend/package.json\u0000backend/server.js\u0000backend/test_profile.js\u0000frontend-admin/.gitignore\u0000frontend-admin/README.md\u0000frontend-admin/eslint.config.js\u0000frontend-admin/index.html\u0000frontend-admin/package-lock.json\u0000frontend-admin/package.json\u0000frontend-admin/postcss.config.js\u0000frontend-admin/public/favicon.svg\u0000frontend-admin/public/icons.svg\u0000frontend-admin/src/App.css\u0000frontend-admin/src/App.jsx\u0000frontend-admin/src/assets/hero.png\u0000frontend-admin/src/assets/react.svg\u0000frontend-admin/src/assets/vite.svg\u0000frontend-admin/src/index.css\u0000frontend-admin/src/main.jsx\u0000frontend-admin/tailwind.config.js\u0000frontend-admin/vite.config.js\u0000frontend-mobile/.gitignore\u0000frontend-mobile/App.js\u0000frontend-mobile/app.json\u0000frontend-mobile/assets/adaptive-icon.png\u0000frontend-mobile/assets/favicon.png\u0000frontend-mobile/assets/icon.png\u0000frontend-mobile/assets/splash-icon.png\u0000frontend-mobile/index.js\u0000frontend-mobile/package-lock.json\u0000frontend-mobile/package.json\u0000frontend-web/.gitignore\u0000frontend-web/README.md\u0000frontend-web/eslint.config.js\u0000frontend-web/index.html\u0000frontend-web/package-lock.json\u0000frontend-web/package.json\u0000frontend-web/postcss.config.js\u0000frontend-web/public/favicon.svg\u0000frontend-web/public/icons.svg\u0000frontend-web/src/App.css\u0000frontend-web/src/App.jsx\u0000frontend-web/src/assets/hero.png\u0000frontend-web/src/assets/react.svg\u0000frontend-web/src/assets/vite.svg\u0000frontend-web/src/context/AuthContext.jsx\u0000frontend-web/src/context/CartContext.jsx\u0000frontend-web/src/index.css\u0000frontend-web/src/main.jsx\u0000frontend-web/src/pages/Cart.jsx\u0000frontend-web/src/pages/Checkout.jsx\u0000frontend-web/src/pages/ForgotPassword.jsx\u0000frontend-web/src/pages/Home.jsx\u0000frontend-web/src/pages/Login.jsx\u0000frontend-web/src/pages/ProductDetail.jsx\u0000frontend-web/src/pages/Profile.jsx\u0000frontend-web/src/pages/Register.jsx\u0000frontend-web/tailwind.config.js\u0000frontend-web/vite.config.js\u0000run_servers.sh\u0000setup_guide.md\u0000",
    "exitCode": 0
  }
]

````

### evidence/environment/smoke-summary.json

````text
{
  "purpose": "Phase 1 infrastructure only",
  "formalHw06TestCases": 0,
  "executedAt": "2026-12-07T12:24:19.699Z",
  "baseUrl": "http://127.0.0.1:3000",
  "studentId": "23120355",
  "requests": 1,
  "assertions": 2,
  "failures": 0,
  "source": {
    "checkedFiles": 66,
    "unchanged": true,
    "revision": "85af3ba875c88283615e22cb108f13e2fccaf0e9",
    "acceptedRepresentations": "original audited worktree or exact upstream Git blob"
  }
}

````

### evidence/environment/postman-desktop-check.json

````text
{
  "checked_at_utc": "2026-12-07T12:27:38.3264271Z",
  "executable": "C:\\Users\\Admin\\AppData\\Local\\Postman\\Postman.exe",
  "product_version": "12.33.0",
  "installed": true,
  "workspace_import_verified": false
}
````

### evidence/environment/newman-smoke-console.txt

````text
newman

HW06 infrastructure smoke — not the assignment test suite

→ INFRA-01: backend GET products handshake
  ┌
  │ 'INFRA X-Student-Id:', '23120355'
  └
  GET http://127.0.0.1:3000/api/products [200 OK, 1.47kB, 64ms]
  √  Infrastructure endpoint responds
  √  JSON transport is readable

┌─────────────────────────┬──────────────────┬──────────────────┐
│                         │         executed │           failed │
├─────────────────────────┼──────────────────┼──────────────────┤
│              iterations │                1 │                0 │
├─────────────────────────┼──────────────────┼──────────────────┤
│                requests │                1 │                0 │
├─────────────────────────┼──────────────────┼──────────────────┤
│            test-scripts │                1 │                0 │
├─────────────────────────┼──────────────────┼──────────────────┤
│      prerequest-scripts │                1 │                0 │
├─────────────────────────┼──────────────────┼──────────────────┤
│              assertions │                2 │                0 │
├─────────────────────────┴──────────────────┴──────────────────┤
│ total run duration: 167ms                                     │
├───────────────────────────────────────────────────────────────┤
│ total data received: 1.2kB (approx)                           │
├───────────────────────────────────────────────────────────────┤
│ average response time: 64ms [min: 64ms, max: 64ms, s.d.: 0µs] │
└───────────────────────────────────────────────────────────────┘
{
  "infrastructureRequests": 1,
  "assertions": 2,
  "failures": 0,
  "reports": "evidence/environment/"
}
````

<a id="a16"></a>
## A16

### docs/phase-01-environment.md

````text
# Giai đoạn 1 — Baseline và môi trường kiểm thử

Ngày thực hiện: 07/12/2026, Asia/Bangkok. Trạng thái: **READY_FOR_HUMAN_REVIEW**. Giai đoạn 2 và bộ test của ba API chưa bắt đầu.

## 1. Kết quả đã xác minh

| Thành phần | Kết quả | Bằng chứng |
|---|---|---|
| Repository của SV | `vhthawng/software-testing-hw06`, PUBLIC, nhánh main | [Verification JSON](../evidence/environment/phase-01-verification.json) |
| Commit Giai đoạn 0 | `729f896f7c8e43a1bb69b17db1c003e00aad330a` đã có trên origin/main | `git ls-remote` trong command results |
| Node / npm | Node v24.20.0 / npm 11.19.0 | [Command results](../evidence/environment/phase-01-command-results.json) |
| Postman Desktop | 12.33.0, executable có trên máy | [Desktop metadata](../evidence/environment/postman-desktop-check.json) |
| Postman CLI | 1.75.0, khác với Newman | Verification JSON |
| Newman / HTML reporter | 6.2.3 / newman-reporter-htmlextra 1.23.1; cài local và khóa phiên bản | package.json + package-lock.json |
| SQLite native dependency | sqlite3 6.0.1 load được; SQLite library 3.52.0 | Verification JSON |
| Backend | Bản sao cô lập chạy ở `http://127.0.0.1:3000` | Owned-process/readiness checks |
| Source SUT | 66 file gốc giữ nguyên; working tree SUT sạch | Hash check + revision manifest |
| Fixture | Admin, hai user sở hữu khác nhau, sản phẩm đích/đối chứng và cart | Public fixture trong Verification JSON |
| Newman smoke hạ tầng | 1 request, 2 assertions, 0 failures, có header `23120355` | [Console](../evidence/environment/newman-smoke-console.txt), [JSON](../evidence/environment/newman-smoke.json), [HTML](../evidence/environment/newman-smoke.html) |
| Ignore và public candidates | Runtime/tokens/dependencies được ignore; đã kiểm tra token phiên không xuất hiện trong các file dự kiến public tại thời điểm verify | Verification JSON |

**Smoke hạ tầng không tính vào ≥35 test/API, hai case CI mẫu hoặc kết quả kiểm thử nghiệp vụ HW06.** Ba API mục tiêu chưa được gọi để kiểm thử: chưa PUT profile, chưa POST checkout, chưa PUT sản phẩm. Các request readiness và chuẩn bị fixture là support requests, đều gửi `X-Student-Id` qua helper chung.

## 2. Cách giữ nguyên SUT

`database.js` của SUT gọi khởi tạo khi module được import, trong đó có DROP/CREATE/seed tables. Vì thế chạy trực tiếp server tại source sẽ tác động database ở source.

Môi trường này chỉ sao chép `server.js`, `database.js`, `package.json` và lockfile sang `.local/sut/backend/`. Backend chạy tại bản sao, tạo database ở đó. Không copy database gốc để chạy và không sửa logic validation/auth/business của SUT.

- `npm run env:prepare` kiểm tra source hash/revision và copy bốn file. Khi server riêng đang chạy, lệnh từ chối overwrite.
- `npm run env:start` chỉ dùng cổng 3000 khi rảnh; không dừng tiến trình khác. Khởi động server ẩn và chờ dữ liệu seed sẵn sàng.
- `npm run env:stop` kiểm tra PID và command line trước khi dừng đúng server do helper quản lý.
- `npm run env:reset` dừng server riêng, chuẩn bị, khởi động và tạo fixture lại. Mọi lần khởi động SUT đều seed lại DB; giỏ in-memory cũng mất.
- File environment/token được tạo lại theo instance. Việc tạo lại file không được diễn giải thành server đã revoke token cũ.

Đã chạy reset thành công trên runtime và kiểm tra source gốc vẫn nguyên vẹn. Không gọi `node eshop-sut/backend/server.js` hoặc `node eshop-sut/backend/database.js` để thao tác môi trường kiểm thử.

## 3. Source Git và clone tái lập

`eshop-sut/` hiện là repository Git riêng, sạch, ở commit **85af3ba875c88283615e22cb108f13e2fccaf0e9**. Commit đó đã được xác minh tồn tại trên upstream `ttbhanh/eshop-sut`.

Baseline parent repo sẽ giữ SUT bằng gitlink/submodule với URL trong `.gitmodules`, không chép hoặc sửa lịch sử Git bên trong SUT. Chỉ khi SV commit baseline Giai đoạn 1 thì gitlink mới được đưa vào lịch sử parent repo.

```powershell
git clone --recurse-submodules https://github.com/vhthawng/software-testing-hw06.git
# Hoặc với checkout đã có, sau khi baseline này được commit/push:
git submodule update --init --recursive
```

[sut-baseline.json](sut-baseline.json) giữ hash nguyên trạng Windows ở Giai đoạn 0. [sut-revision.json](sut-revision.json) bổ sung hash byte Git blob tại revision đã ghim. Helper chấp nhận đúng một trong hai biểu diễn đã biết (Windows CRLF hoặc Git blob LF), không bỏ qua thay đổi code. `.gitattributes` giữ byte artifacts/evidence của parent repo khi checkout. CI sau này cần checkout submodules.

## 4. Chạy môi trường từ đầu

Yêu cầu Node 24.x; phiên bản đã kiểm chứng là 24.20.0. Chạy tại thư mục HW06:

```powershell
npm ci --ignore-scripts
npm run env:prepare
npm run env:install
npm run env:start
npm run env:fixtures
npm run env:status
npm run env:smoke
```

Muốn kiểm tra tổng hợp và xuất lại bằng chứng hạ tầng:

```powershell
npm run env:verify
```

Lệnh verify cần GitHub CLI truy cập được repo, backend/fixture đã sẵn sàng; nó kiểm tra hạ tầng, source, ignore và file public. Nó chạy smoke hạ tầng, không sinh bộ test bài tập. `npm ci` backend có thể cảnh báo về dependency/install scripts; lần thiết lập này đã load được sqlite3 native và chạy backend thành công. Không sửa package/lockfile SUT để xử lý cảnh báo.

Lệnh reset chỉ dùng khi muốn xóa dữ liệu kiểm thử trong runtime:

```powershell
npm run env:reset
```

Sau reset, import lại file Postman environment private mới. Khi không dùng nữa: `npm run env:stop`.

## 5. Fixture và Postman

| Vai trò | Dữ liệu trong instance hiện đã tạo |
|---|---|
| Admin | Seed admin, role admin |
| User A / User B | Hai tài khoản tổng hợp, role user, chủ sở hữu khác nhau |
| Product target / control | Hai sản phẩm tổng hợp khác ID; category lấy từ dữ liệu thật |
| Cart | User A có 2 đơn vị sản phẩm target; nominal total 200000 |
| Orders | Fixture chưa gọi checkout, chưa tạo order |

IDs cụ thể được đọc từ [Verification JSON](../evidence/environment/phase-01-verification.json), không dùng các ID ở một instance cũ làm quy tắc bất biến.

- Template public: `tools/postman-environment.template.json`, token trống.
- File dùng ở máy này: `.local/postman-environment.private.json`, có tokens và IDs thật cho instance; đã được ignore.
- Collection smoke: `tools/environment-smoke.postman_collection.json`, schema v2.1.

Postman Desktop 12 và Newman có khác biệt collection format: giữ file v2.1 làm canonical cho Newman. Có thể import bản sao vào Desktop để chạy, nhưng không thay canonical file bằng bản xuất format v3. Tham khảo [Postman CLI/Newman migration](https://learning.postman.com/latest-v-12/docs/reference/newman-cli/migrate-to-postman-cli).

ENV-01 của Giai đoạn 0 được xử lý bằng kiểm tra seed và đăng nhập thật: mật khẩu demo admin theo seed/SRS hiện tại đăng nhập được; hướng dẫn setup cũ ghi khác. Đây là xác minh fixture, không thay thế oracle nghiệp vụ hoặc phát hiện bug của ba API mục tiêu.

## 6. Những việc HUMAN cần làm để đóng giai đoạn

1. Mở Postman Desktop, chọn workspace và import collection smoke cùng file private environment ở trên. Việc import vào workspace chưa được AI xác nhận đã thực hiện.
2. Chọn environment đúng, chạy collection smoke nếu muốn kiểm chứng GUI và kiểm tra console có `X-Student-Id: 23120355`. Ảnh bắt buộc của bộ test chính sẽ thu ở Giai đoạn 3.5, không nhận smoke này thay bằng chứng cuối bài.
3. Review hướng dẫn/runtime/fixture và báo chỗ cần sửa. Không paste token phiên từ file private vào báo cáo public.
4. Commit/push baseline Giai đoạn 1 sau khi review. Lượt này AI chưa được giao commit/push.

Lệnh stage gợi ý (chạy sau khi audit cuối lượt đã đồng bộ):

```powershell
git add -- .gitignore .gitattributes .gitmodules package.json package-lock.json tools docs README.md .agents/skills AGENTS.md resources template test-diagram.excalidraw test-diagram.png AI-Audit-Report.md audit-evidence evidence/environment
git add -- eshop-sut
git diff --cached --check
git ls-files --stage -- eshop-sut
git diff --cached --stat
git diff --cached
git commit -m "chore: establish isolated HW06 API testing environment"
git push
```

Entry `eshop-sut` phải có mode `160000` và revision `85af3ba875c88283615e22cb108f13e2fccaf0e9`. Không stage `.local`, node_modules, backups/watch state hoặc file token. Sau review/commit/push mới chuyển Giai đoạn 2; chưa chạy hết bài.

## 7. Kiểm tra và giới hạn

- Fixture setup gọi lại trong cùng instance tái sử dụng dữ liệu, không tạo thêm user/product.
- Prepare bị từ chối khi owned server đang chạy; reset chỉ quản lý runtime của project.
- Lần đầu script kiểm tra public candidates gặp directory của nested SUT repo; đã sửa để duyệt tracked files bên trong thay vì đọc directory như file. Lượt verify sau đã hoàn thành.
- GUI workspace import và screenshot do HUMAN thực hiện; chưa đánh dấu hoàn tất khi chưa có xác nhận.
- Không tạo test cases ≥35/API, CI workflow/runs, bug issues hoặc sửa SUT ở giai đoạn này.

Nguồn công cụ: [Newman chính thức](https://github.com/postmanlabs/newman), [cài/chạy Newman](https://learning.postman.com/docs/collections/using-newman-cli/installing-running-newman), [HTML reporter](https://www.npmjs.com/package/newman-reporter-htmlextra).

````

### docs/sut-revision.json

````text
{
  "repository": "https://github.com/ttbhanh/eshop-sut.git",
  "commit": "85af3ba875c88283615e22cb108f13e2fccaf0e9",
  "clean_worktree_verified": true,
  "representation_note": "Phase-0 hashes preserve the original Windows worktree. Exact Git-blob hashes additionally support Linux and core.autocrlf=false checkouts without accepting code changes.",
  "files": [
    {
      "path": "eshop-sut/api_specification.md",
      "audited_worktree_sha256": "488cbcb790099ba9cbb34c7c80ba04c6aec9e9ebb598f031ffa575737547b139",
      "git_blob_sha256": "7a0f4f9d8afcd77980e059c514fabb4527a6793951923e2fd21745c9e8bb4ea2",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/backend/database.js",
      "audited_worktree_sha256": "50012f35c2cf0776dd837482d76adf701f0ee40cdcb9d80143278fccde034717",
      "git_blob_sha256": "3366420632bb9c982905b22e3969f69515e39e7a37a4f84eba56ead7e94afed8",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/backend/database.sqlite",
      "audited_worktree_sha256": "c63f00544180ba1fbb1427a9b9dd3f1784842698809972f33ce90482e7420ba6",
      "git_blob_sha256": "c63f00544180ba1fbb1427a9b9dd3f1784842698809972f33ce90482e7420ba6",
      "worktree_equals_blob": true
    },
    {
      "path": "eshop-sut/backend/package-lock.json",
      "audited_worktree_sha256": "15663a68dea9ceb74b8c0ebb6078f7637977c5368b4f175a10112214f003f205",
      "git_blob_sha256": "ec3f3b2dbf1622f1b1121b9d5916ab0eb74d06ed8c59b16082c52c452eebd814",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/backend/package.json",
      "audited_worktree_sha256": "b42d2fd7a0d11e136fa893df1c44b37c648e8efb995abe9fe806ff872c5ac417",
      "git_blob_sha256": "2e536b8fc5009439e9235cf5867ea7a35b8a6e867a94b6738db6938f8d3ebd88",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/backend/server.js",
      "audited_worktree_sha256": "e2263811a1690a63a7dbb4446c3fd33fb87f50d073d9f8cdfab7083a52f5e8ed",
      "git_blob_sha256": "47573ce5a6bf9a894748d2bb56cc8d1659ad7acd033fdd6db6b3e4d9473eb487",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/backend/test_profile.js",
      "audited_worktree_sha256": "c6c40d8c9055ab8388edea20d32a0fb7482b2a037a7d25fe8dfb391de13965c9",
      "git_blob_sha256": "83be517faf69ba3266587aeccb204e317b58b37d5264d5197fdabedccfef3156",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-admin/.gitignore",
      "audited_worktree_sha256": "d50ab07e11fa4bf3b1c7c3312e1d7baeab56cca756832ccf40476823ad2a38b7",
      "git_blob_sha256": "fe718e7babb14f3cbad2d97f08889b9ce5215ed3fe0e43b2b8cfbfb3b9b844e8",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-admin/eslint.config.js",
      "audited_worktree_sha256": "9f9b44b8e55768eaf86e417b96919510b12055d87806e0e2f0703c5a0eb64817",
      "git_blob_sha256": "0197d9a843aaae267303c4d1ab1a43afad1afacc7646cdf6cf94a5af6b815fb8",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-admin/index.html",
      "audited_worktree_sha256": "5b07a50393b8680ba8bb6a934f97481bc70f21d74562eafef40b97cd41796c6b",
      "git_blob_sha256": "92bca5a8887583de6c7303832f9a473da07838a2db5ec0b01aad919333a51ff3",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-admin/package-lock.json",
      "audited_worktree_sha256": "e6849174a2b04edc42e86e2da2250d960c67440db2dca11773c626ebbb33166e",
      "git_blob_sha256": "e0eaca4bc3a72aa6144af87100b6f298959a0559f78aec5a37daad7f5ef29914",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-admin/package.json",
      "audited_worktree_sha256": "7480710172139223a6101dc9ae314ab9239d1d85308882b21c577ebf0d6fc722",
      "git_blob_sha256": "864d33ee377745b6c2841cac3a237c291a1b14ce0001067c62e4b0df7539e2a7",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-admin/postcss.config.js",
      "audited_worktree_sha256": "374f669f08b18e67d0a7264fa45b71228017e604fe7f6db8a5c1bd5ba27e5c98",
      "git_blob_sha256": "190c877db466995bf1482f4a16abd06e04a89ede3119341e2a86ff96e1737b27",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-admin/public/favicon.svg",
      "audited_worktree_sha256": "61bc9a161de58248288e6905425d7180f0624c2865007b97d763fdac12043a66",
      "git_blob_sha256": "61bc9a161de58248288e6905425d7180f0624c2865007b97d763fdac12043a66",
      "worktree_equals_blob": true
    },
    {
      "path": "eshop-sut/frontend-admin/public/icons.svg",
      "audited_worktree_sha256": "7ca2d67c9c3aebf50cdc8709ee8aacf8cdb8cc7ea6325ea94939caef5da1c53d",
      "git_blob_sha256": "b45fa506195cfcdef406ba9f0c77b36ddc1a7c224040926ec70abc2fdea7b93a",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-admin/README.md",
      "audited_worktree_sha256": "a2648adf2f4e92d188d79e14c2b26e207bb0654e90beb5d99e7eb594d995fe65",
      "git_blob_sha256": "a460b4dc7e6392e76aa54d844c9261b8db0adb7f967ba8300526456f1dcf5fb4",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-admin/src/App.css",
      "audited_worktree_sha256": "c2571ce7245629994b8adc84f6c48e1920f047a4e7e29c89a4aeb51eeb1b5433",
      "git_blob_sha256": "6e25a776d3e8102da5bacb3cb99f4a5fc662a2e01e6143140671a556d28c3d5c",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-admin/src/App.jsx",
      "audited_worktree_sha256": "f43a7ed720eb2608563ab5329edc2858f4aab913ecfb57784b30a467803c5b5f",
      "git_blob_sha256": "f9343c4bf1f76530ffc6ff8884cedfcfe41083132fd31730259fecf2b44fd92e",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-admin/src/assets/hero.png",
      "audited_worktree_sha256": "881ffbcaafc212e49addad08846a5b82761355fa20624253af3477ba33262c5c",
      "git_blob_sha256": "881ffbcaafc212e49addad08846a5b82761355fa20624253af3477ba33262c5c",
      "worktree_equals_blob": true
    },
    {
      "path": "eshop-sut/frontend-admin/src/assets/react.svg",
      "audited_worktree_sha256": "35ef61ed53b323ae94a16a8ec659b3d0af3880698791133f23b084085ab1c2e5",
      "git_blob_sha256": "35ef61ed53b323ae94a16a8ec659b3d0af3880698791133f23b084085ab1c2e5",
      "worktree_equals_blob": true
    },
    {
      "path": "eshop-sut/frontend-admin/src/assets/vite.svg",
      "audited_worktree_sha256": "2f1f6c6f90a0ef7422cbb4cfafcd8ad329c507a18afdc34cc21fa72179b9c54a",
      "git_blob_sha256": "5be21acd42eb7b896e517f4e0f0f11eb5c5d9e54fbbcebe9453f033008fcca6f",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-admin/src/index.css",
      "audited_worktree_sha256": "fe45b8b501f6e1017fb3b854a55e110e88a4e72ccc7eabc637f64fad1fea701b",
      "git_blob_sha256": "37abc5f205cc962b61ec587d54e6f1bb4c19e715a260cb6b26f3bc4de8614226",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-admin/src/main.jsx",
      "audited_worktree_sha256": "6bf20ed84acf549812a5aca0ace32c7fdbbc1a9e93897e240aaa69cd10964844",
      "git_blob_sha256": "acb24feb3540b5ee687f5a65bdbb81fe3644aa19da89256bc24b18d8ee010410",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-admin/tailwind.config.js",
      "audited_worktree_sha256": "af56bf883fdeb1a969e93a860f72b9afd5f3bbca20686c47a2314a82369ff670",
      "git_blob_sha256": "2248bf828c19499e4a34a9d6696bc862cd53989239b7b4a61a76eef20bfacb79",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-admin/vite.config.js",
      "audited_worktree_sha256": "737f549c50a6b05933222c95662e8cb6a1d75e2b94011aab5647d87f2ff50a9d",
      "git_blob_sha256": "9d9ed451928037e1fa0cd50a8d4812114c36c0e424365b47ab384bd9665f08a5",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-mobile/.gitignore",
      "audited_worktree_sha256": "e251834bb25ee532544443f249277daffe44e9eab5e7c65d34a5bd8cdd1fa683",
      "git_blob_sha256": "5936b94a73a28b6735de672b54c2c058a33c9ae1edb62d87d6a4418e14447805",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-mobile/App.js",
      "audited_worktree_sha256": "f32d1e6288602407d82b34ec2e1b39efb652ec82d1c4173dd6a4bf477795de1b",
      "git_blob_sha256": "0fc50e37746248bc4baebd3452f93f9572ce9ecd450f53df6f0c1ff567443ea6",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-mobile/app.json",
      "audited_worktree_sha256": "02ea75559cb0b38dc12665de47236c88b7d3614771fa0602a8d8c70edcd3797f",
      "git_blob_sha256": "9f86cf38dc6ae84fc72fd8f7a237a7e74efe5129588d5a9b9927e7775a61ea1c",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-mobile/assets/adaptive-icon.png",
      "audited_worktree_sha256": "5f4c0a732b6325bf4071d9124d2ae67e037cb24fcc9c482ef82bea742109a3b8",
      "git_blob_sha256": "5f4c0a732b6325bf4071d9124d2ae67e037cb24fcc9c482ef82bea742109a3b8",
      "worktree_equals_blob": true
    },
    {
      "path": "eshop-sut/frontend-mobile/assets/favicon.png",
      "audited_worktree_sha256": "24272cdaeff82cc5facdaccd982a6f05b60c4504704bbf94c19a6388659880bb",
      "git_blob_sha256": "24272cdaeff82cc5facdaccd982a6f05b60c4504704bbf94c19a6388659880bb",
      "worktree_equals_blob": true
    },
    {
      "path": "eshop-sut/frontend-mobile/assets/icon.png",
      "audited_worktree_sha256": "74c64047eb557b1341bba7a2831eedde9ddb705e6451a9ad9f5552bf558f13de",
      "git_blob_sha256": "74c64047eb557b1341bba7a2831eedde9ddb705e6451a9ad9f5552bf558f13de",
      "worktree_equals_blob": true
    },
    {
      "path": "eshop-sut/frontend-mobile/assets/splash-icon.png",
      "audited_worktree_sha256": "5f4c0a732b6325bf4071d9124d2ae67e037cb24fcc9c482ef82bea742109a3b8",
      "git_blob_sha256": "5f4c0a732b6325bf4071d9124d2ae67e037cb24fcc9c482ef82bea742109a3b8",
      "worktree_equals_blob": true
    },
    {
      "path": "eshop-sut/frontend-mobile/index.js",
      "audited_worktree_sha256": "eeb521c7e92449108273176e095741230773d345d528455c1f70cf7f2e9c7ee1",
      "git_blob_sha256": "5c157f4d44972d9c84415e1e4bda595b3abcd8cf733f8a9cd20935bec3eccc42",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-mobile/package-lock.json",
      "audited_worktree_sha256": "00a7e18e1ea354ebb71769f8905e8a88a754b1fd9c673cd753e36cd55c9d7878",
      "git_blob_sha256": "f269e80c1b614399fc480ff4560cfdfdf89aa56a5b47c4198ce703ee6aab7d6e",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-mobile/package.json",
      "audited_worktree_sha256": "4dd021b710ae0cffe614eed6947bd041802127b83c33799ef7f20957c2c9ea54",
      "git_blob_sha256": "a21692637c65ece46b9221f86dc707fd2075de25a7d2679cbae8ec41fd9d3cc7",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/.gitignore",
      "audited_worktree_sha256": "d50ab07e11fa4bf3b1c7c3312e1d7baeab56cca756832ccf40476823ad2a38b7",
      "git_blob_sha256": "fe718e7babb14f3cbad2d97f08889b9ce5215ed3fe0e43b2b8cfbfb3b9b844e8",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/eslint.config.js",
      "audited_worktree_sha256": "9f9b44b8e55768eaf86e417b96919510b12055d87806e0e2f0703c5a0eb64817",
      "git_blob_sha256": "0197d9a843aaae267303c4d1ab1a43afad1afacc7646cdf6cf94a5af6b815fb8",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/index.html",
      "audited_worktree_sha256": "fc737b6e08805db5d332d646bd0dbceda8ee9c08a5a7ee4be316a75a5d27c077",
      "git_blob_sha256": "98f9bc86411a4458bf63c0f4b4ebf1fa0a0164526c51842d42c58cf1ed6e0e2e",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/package-lock.json",
      "audited_worktree_sha256": "3a2f77044ea23f8aabcfeda91ce374bf04f8e5cd719171756ec6436df7b42608",
      "git_blob_sha256": "233eda7584cdac2ef4ea426733dd04896c66018953b2085ea05bf327edd148c8",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/package.json",
      "audited_worktree_sha256": "d4060489ce1e9aa1fc7427bc411feb648596e7aec30dce1417b9a79ffb3d2cdb",
      "git_blob_sha256": "59508d2919c7930076d08921f67c9e36abe179c42b4fd78f56054800a6f8921e",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/postcss.config.js",
      "audited_worktree_sha256": "374f669f08b18e67d0a7264fa45b71228017e604fe7f6db8a5c1bd5ba27e5c98",
      "git_blob_sha256": "190c877db466995bf1482f4a16abd06e04a89ede3119341e2a86ff96e1737b27",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/public/favicon.svg",
      "audited_worktree_sha256": "61bc9a161de58248288e6905425d7180f0624c2865007b97d763fdac12043a66",
      "git_blob_sha256": "61bc9a161de58248288e6905425d7180f0624c2865007b97d763fdac12043a66",
      "worktree_equals_blob": true
    },
    {
      "path": "eshop-sut/frontend-web/public/icons.svg",
      "audited_worktree_sha256": "7ca2d67c9c3aebf50cdc8709ee8aacf8cdb8cc7ea6325ea94939caef5da1c53d",
      "git_blob_sha256": "b45fa506195cfcdef406ba9f0c77b36ddc1a7c224040926ec70abc2fdea7b93a",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/README.md",
      "audited_worktree_sha256": "a2648adf2f4e92d188d79e14c2b26e207bb0654e90beb5d99e7eb594d995fe65",
      "git_blob_sha256": "a460b4dc7e6392e76aa54d844c9261b8db0adb7f967ba8300526456f1dcf5fb4",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/src/App.css",
      "audited_worktree_sha256": "c2571ce7245629994b8adc84f6c48e1920f047a4e7e29c89a4aeb51eeb1b5433",
      "git_blob_sha256": "6e25a776d3e8102da5bacb3cb99f4a5fc662a2e01e6143140671a556d28c3d5c",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/src/App.jsx",
      "audited_worktree_sha256": "87183b80b99bd8a7e51777642f9b4ae1ad849ee4669ec7ed123f62eca68c3fed",
      "git_blob_sha256": "0ff55b382eab5a976a25ef4855d04e6c17c44f202552d34366e0c31508204d50",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/src/assets/hero.png",
      "audited_worktree_sha256": "881ffbcaafc212e49addad08846a5b82761355fa20624253af3477ba33262c5c",
      "git_blob_sha256": "881ffbcaafc212e49addad08846a5b82761355fa20624253af3477ba33262c5c",
      "worktree_equals_blob": true
    },
    {
      "path": "eshop-sut/frontend-web/src/assets/react.svg",
      "audited_worktree_sha256": "35ef61ed53b323ae94a16a8ec659b3d0af3880698791133f23b084085ab1c2e5",
      "git_blob_sha256": "35ef61ed53b323ae94a16a8ec659b3d0af3880698791133f23b084085ab1c2e5",
      "worktree_equals_blob": true
    },
    {
      "path": "eshop-sut/frontend-web/src/assets/vite.svg",
      "audited_worktree_sha256": "2f1f6c6f90a0ef7422cbb4cfafcd8ad329c507a18afdc34cc21fa72179b9c54a",
      "git_blob_sha256": "5be21acd42eb7b896e517f4e0f0f11eb5c5d9e54fbbcebe9453f033008fcca6f",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/src/context/AuthContext.jsx",
      "audited_worktree_sha256": "562a306cbeaae152a5ebaf2f9feaf75a0da9f78618b798668ce1491ef0b4e968",
      "git_blob_sha256": "a7daa09d80f865916a08414d2e04f1963a76fe9681b0df3430f38c08c3f8277f",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/src/context/CartContext.jsx",
      "audited_worktree_sha256": "9183a9c420522f26954aa995105100ae88070a2143ff2ccbe9e6163b4a1c104d",
      "git_blob_sha256": "90c651f90aa810f9b710b996e8ec01c13e70bb3c2fbe5097854f5e1d8aa055ae",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/src/index.css",
      "audited_worktree_sha256": "6e36b259af03bf74eb83cc4e8126ed4e601f596c17c88435182f408d8e601344",
      "git_blob_sha256": "5b5b141d4d1381d802d186b0bebd6deeb511624eee65c849acfe45ad96f086c1",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/src/main.jsx",
      "audited_worktree_sha256": "6bf20ed84acf549812a5aca0ace32c7fdbbc1a9e93897e240aaa69cd10964844",
      "git_blob_sha256": "acb24feb3540b5ee687f5a65bdbb81fe3644aa19da89256bc24b18d8ee010410",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/src/pages/Cart.jsx",
      "audited_worktree_sha256": "503d1f8a0f5b5e5f3eb91dd819795c1e04e6ca7a48cd4f8d5c99c8ffebe2c521",
      "git_blob_sha256": "a871b0e49a46f5fbf4f56ddee88e8a6ffc35fbf327b4670457adcf41db1e4172",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/src/pages/Checkout.jsx",
      "audited_worktree_sha256": "c8246642b7935dc3feb93056f8b61990584a7f16f1f1759d7ecbc9172521287a",
      "git_blob_sha256": "4c99c9d3a14e91da50dc4b9c9dbe1d20499486c7c47d58370139a088910732a2",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/src/pages/ForgotPassword.jsx",
      "audited_worktree_sha256": "a2005b8860b2cb24da63386ac38641c0278f274c441bdf0ad5a038ba829e49df",
      "git_blob_sha256": "665484827a8221132dca16df9e39e30eace2189fae9528c67955f3cf0f0e3467",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/src/pages/Home.jsx",
      "audited_worktree_sha256": "d6bf712e66f605256afc1ccf6642adfd3cac5ef344aa3dac231dafb6c2547a52",
      "git_blob_sha256": "a4fae3173b72e096929a444b3dde7ec7d629e3d7a70aae98b80d9d2bc12c7414",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/src/pages/Login.jsx",
      "audited_worktree_sha256": "1809a1ec12da8e26217c84848c0f48d9008979cf985626dac6f68f2238e513dd",
      "git_blob_sha256": "a8fbfaa540d7ccff1df3953ecebe3738570694d28861992fd6c279542f9861d2",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/src/pages/ProductDetail.jsx",
      "audited_worktree_sha256": "f9211ecb9a0a033029ad1ebd30b9fa5ce3c30beab7a657d7bba1f0e2b052dbe2",
      "git_blob_sha256": "e149badf914642f871df296cd599bad215376bd9d054c285997d47a19b071d34",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/src/pages/Profile.jsx",
      "audited_worktree_sha256": "847f893bf17b311373d6670e027d0083f79bafa50d6552771e4c20fc29bd1469",
      "git_blob_sha256": "ceeb8b9a2e2346188f24b3c2c58e02cc0dd2c58a41808528fa1b13edfc712ece",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/src/pages/Register.jsx",
      "audited_worktree_sha256": "813676211c74de395eb613808e2aa09d66a76b3544dd1b6364ed9882117e041c",
      "git_blob_sha256": "90ba836047035d9ba21c9b7f49631d2f6701d5078d9c1ff61391b6650d5116ab",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/tailwind.config.js",
      "audited_worktree_sha256": "af56bf883fdeb1a969e93a860f72b9afd5f3bbca20686c47a2314a82369ff670",
      "git_blob_sha256": "2248bf828c19499e4a34a9d6696bc862cd53989239b7b4a61a76eef20bfacb79",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/frontend-web/vite.config.js",
      "audited_worktree_sha256": "5cabb639b6b62e19064337abc9f5b4fda0f83e50a47396ca9a3bba388abfdd13",
      "git_blob_sha256": "4d36db3522a7b2dd10e0936e1004373c7ee65f10f7cd7920cd76410459c15a45",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/README.md",
      "audited_worktree_sha256": "7859599624a8f94e7b28859f5e3edbee71f275e1a71043e3efcab10d5ee14cdd",
      "git_blob_sha256": "e44deb191261c190919ffb680db8f19c5f10b9cea5ed2c6c2d0f499806099720",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/run_servers.sh",
      "audited_worktree_sha256": "d2fdf9305c21adb008b6a8957bf87a443c5b3b8557ca71dcd3763666c39e338f",
      "git_blob_sha256": "fdae6d378bcefa1ebbfc1361a61063af4b2c119d75ca87e6a1c18666a4a14239",
      "worktree_equals_blob": false
    },
    {
      "path": "eshop-sut/setup_guide.md",
      "audited_worktree_sha256": "78e6f4e8a9a46e62c770d818990349f430becefbb5ed0c9cb903779ea98ba072",
      "git_blob_sha256": "140ee6a8d19c5869aeea06630b9781163701717456e2f4068b36bf3717edc529",
      "worktree_equals_blob": false
    }
  ]
}

````

### docs/progress.json

````text
{
  "current_phase": "1",
  "phase_status": "READY_FOR_HUMAN_REVIEW",
  "student": {
    "name": "Võ Hữu Thắng",
    "student_id": "23120355",
    "class_or_cohort": null,
    "deadline_moodle": null,
    "deferred_by_student": [
      "class_or_cohort",
      "deadline_moodle"
    ]
  },
  "api_selection": {
    "status": "CONFIRMED",
    "feature_selection_source": "HW02 report: scope statement only",
    "old_cases_or_decisions_imported": false,
    "nonduplicate_group_confirmed": true,
    "apis": [
      {
        "id": "API-A",
        "pool": "A",
        "feature": "FR-04 Profile",
        "method": "PUT",
        "path": "/api/users/me"
      },
      {
        "id": "API-B",
        "pool": "B",
        "feature": "FR-08 Checkout",
        "method": "POST",
        "path": "/api/checkout"
      },
      {
        "id": "API-C",
        "pool": "C",
        "feature": "FR-15 Product update",
        "method": "PUT",
        "path": "/api/products/:id"
      }
    ]
  },
  "decisions": {
    "sut_modification_allowed": false,
    "commit_and_push_owner": "HUMAN",
    "video_demo_selected": true,
    "ci_strategy": "two verified passing cases -> add one verified bug case -> expand to full suite",
    "ci_scope_disclosure_required": true
  },
  "human_actions_pending": [
    "Import infrastructure collection/private environment into Postman workspace",
    "Review phase-01 environment and baseline",
    "Commit/push phase-01 baseline after review"
  ],
  "plan_source": {
    "source_ordinal": 905,
    "timestamp_utc": "2026-12-07T11:35:56.826Z",
    "sha256_utf8": "4c6d6d157e069e9c1126ef28f53ca7a019465f7e68c552d3078c88c43bbbc7a3"
  },
  "baseline": {
    "git_head": "70b2f6188bf7649ba368aabfe411bb4f8a96b2c3",
    "sut_file_count": 66,
    "manifest": "docs/sut-baseline.json"
  },
  "execution": {
    "api_calls_made": true,
    "dependencies_installed": true,
    "sut_seeded_or_reset": true,
    "test_cases_generated": 0,
    "test_cases_executed": 0,
    "ci_runs": 0,
    "original_sut_seeded_or_reset": false,
    "runtime_only": true
  },
  "phases": {
    "0": "COMMITTED_ON_ORIGIN",
    "1": "READY_FOR_HUMAN_REVIEW",
    "2": "NOT_STARTED",
    "3": "NOT_STARTED",
    "4": "NOT_STARTED",
    "5": "NOT_STARTED",
    "final_submission": "NOT_STARTED"
  },
  "course_reading": {
    "confirmed_by_student": true,
    "source_message_id": "M001100",
    "timestamp_utc": "2026-12-07T11:55:50.920Z"
  },
  "phase_00_review": {
    "approved": true,
    "source_message_id": "M001158",
    "timestamp_utc": "2026-12-07T12:02:18.065Z",
    "evidence": "docs/phase-00-review.json"
  },
  "phase_00_commit_authorization": {
    "executor": "AI",
    "delegated_by": "HUMAN",
    "scope": "Phase 0 documents only",
    "sha_source": "Git history; hash not embedded into the commit itself",
    "push": false
  },
  "phase_00_commit": {
    "sha": "729f896f7c8e43a1bb69b17db1c003e00aad330a",
    "present_on_origin": true,
    "evidence": "evidence/environment/phase-01-command-results.json"
  },
  "infrastructure_smoke": {
    "requests": 1,
    "assertions": 2,
    "failures": 0,
    "formal_test_cases_counted": 0,
    "evidence": "evidence/environment/smoke-summary.json"
  },
  "environment": {
    "base_url": "http://127.0.0.1:3000",
    "source_revision": "85af3ba875c88283615e22cb108f13e2fccaf0e9",
    "verification": "evidence/environment/phase-01-verification.json",
    "private_environment": ".local/postman-environment.private.json",
    "postman_workspace_import": "PENDING_STUDENT"
  }
}

````

### docs/requirements-checklist.md

````text
# Checklist truy vết yêu cầu HW06

Nguồn: [2026.HW06.API Testing_En.pdf](../2026.HW06.API%20Testing_En.pdf), đủ 8 trang. Ngày đối chiếu: 07/12/2026.

`Chưa thực hiện` không đồng nghĩa thiếu yêu cầu trong plan. Chỉ chuyển `Đạt` sau khi có artifact và bằng chứng tương ứng. `Có nền tảng` chưa phải hoàn tất yêu cầu. Các mục CI bên dưới ghi rõ phạm vi hai run mẫu theo quyết định của SV.

## Cách sử dụng

Đây là checklist **toàn bộ bài HW06**, không phải danh sách cần làm hết ở Giai đoạn 0. Đọc để kiểm tra kế hoạch có bỏ sót yêu cầu hoặc phân công sai; mỗi mục được cập nhật ở giai đoạn tương ứng khi có bằng chứng. Không đánh dấu hoàn thành các mục tương lai chỉ vì đã đọc checklist.

Hiện tại, SV chỉ cần review bộ ba API và các quyết định trong [phạm vi Giai đoạn 0](phase-00-scope.md), phản hồi chỗ cần sửa, rồi commit/push mốc tài liệu. SV đã xác nhận đọc bài giảng API Testing; không cần xác nhận lại mục đó. Việc review checklist khác với human audit từng test case ở Giai đoạn 3.3.

## Danh sách yêu cầu

| ID | Yêu cầu / căn cứ đề | Giai đoạn / người thực hiện | Artifact hoặc bằng chứng nghiệm thu | Trạng thái ban đầu |
|---|---|---|---|---|
| HW06-01 | Bài cá nhân; hạn Moodle; không nộp trễ — §1, §17 | 0, cuối bài — HUMAN | Danh tính, deadline SV cung cấp, xác nhận nộp | Đã có tên/MSSV; deadline điền sau |
| HW06-02 | Chọn 3 API, một từ A/B/C; không dùng D — §5 | 0 — AI đối chiếu, HUMAN chốt | PUT users/me; POST checkout; PUT products/:id | Đã chốt trong chat |
| HW06-03 | Bộ ba không trùng hoàn toàn với thành viên nhóm — §5 | 0 — HUMAN | Xác nhận của SV | SV đã xác nhận không trùng |
| HW06-04 | Đọc bài giảng API Testing trước thiết kế — §6 | 0/2 — HUMAN | Xác nhận đọc và nguồn bài giảng | SV đã xác nhận đọc ngày 07/12/2026; workspace có 2 PDF phương pháp |
| HW06-05 | Làm việc với AI từng bước theo kỹ thuật, không một prompt làm hết — §2, §6 | Mỗi chặng — HUMAN dẫn dắt, AI thực hiện | Prompt/output thật, bảng phân tích và quyết định | Đã có plan theo chặng |
| HW06-06 | Mục tiêu ≥35 test case AI/API — §6.1 | 3.2 — AI, HUMAN review | Snapshot AI ban đầu, IDs duy nhất và số lượng/API | Chưa sinh |
| HW06-07 | Domain partitions trên mọi parameter — §6.1 | 3.1 — AI, HUMAN review | Input/context inventory, classes, boundaries và traceability | Chưa phân tích |
| HW06-08 | State transitions, FR-10 và cancellation rules — §6.1 | 3.1/3.5 — AI, HUMAN review | Model/table/sequences, valid/invalid attempts, actual checks | Chưa thiết kế; cần supporting workflow cho API-B |
| HW06-09 | Security theo SEC-01–SEC-07 và rủi ro phù hợp — §6.1 | 3.1/3.5 — AI, HUMAN review | Applicability matrix, security checks, oracle/evidence | Chưa phân tích; không tự nhận full coverage |
| HW06-10 | Response shape/schema theo spec — §6.1 | 3.1/3.5 — AI, HUMAN review | Variant/constraint inventory, schemas/assertions có nguồn | Chưa phân tích; contract gaps đã ghi |
| HW06-11 | Human audit từng case: VALID/INVALID/INCOMPLETE, lý do và sửa — §6.2 | 3.3 — HUMAN, AI ghi/chỉnh theo phản hồi | Review từng ID; before/after và nguồn | Chưa có case để audit |
| HW06-12 | ≥5 case tự bổ sung/API, giải thích AI bỏ sót — §6.3 | 3.4 — HUMAN; AI định dạng | Case origin HUMAN riêng, chưa có trong output AI; rationale | Chưa thực hiện |
| HW06-13 | Execute bằng Postman + Newman hoặc công cụ thay thế — §6.4 | 3.5 — AI chạy CLI, HUMAN kiểm chứng | Collection/data, raw results, HTML report | Newman/HTML đã chạy smoke hạ tầng ở Giai đoạn 1; suite bài tập chưa chạy |
| HW06-14 | Mọi request có X-Student-Id — §6.4 | 1/3.5 — AI thiết lập, HUMAN xác nhận | Header 23120355 kể cả setup trong suite | Đã có giá trị; chưa cấu hình request |
| HW06-15 | Ảnh console thật từ pre-request script chứng minh header — §11 | 3.5 — HUMAN | Screenshot Postman Console gắn với request/run thật | Chưa có |
| HW06-16 | Newman output thật, hostname khớp deployment; localhost hợp lệ — §11 | 3.5 — AI tạo qua chạy thật, HUMAN review | Raw console/output + HTML, base URL và run metadata | Chưa có |
| HW06-17 | Bug thật ghi Markdown và GitHub Issues, mỗi issue có ảnh — §6.5 | 3.6 — AI tái hiện/soạn, HUMAN review/chụp | Steps/data/expected/actual, issue URL, screenshot | Chưa thực thi; không nhập findings HW02 |
| HW06-18 | Dùng nhiều tính năng Postman phù hợp và liệt kê thực tế — §6 | 1/3/4 — AI + HUMAN | Workspace/collection/variables/environment/scripts/data-driven runs và bằng chứng | Chưa thiết lập |
| HW06-19 | Tích hợp API tests vào CI/CD — §6 | Sau khi có cases đã kiểm chứng — AI + HUMAN | Pipeline chạy backend/fixtures/Newman, lưu artifacts kể cả fail | Chưa có |
| HW06-20 | Hai commit/run mẫu: all-pass và một case fail — §6 | CI tăng dần — HUMAN commit/push, AI hỗ trợ | Run 1: 2 case pass; run 2: giữ 2 case + 1 bug case fail; SHA/URLs/ảnh ghi rõ phạm vi | Đã chốt phương án; chưa thực hiện |
| HW06-21 | Sau hai run, tiếp tục full suite và giữ kết quả bug thật — phương án SV chốt | 4 — AI + HUMAN | Full-suite results riêng; không gọi run 2-case là all-pass của full suite cuối | Chưa thực hiện |
| HW06-22 | Báo cáo CI ngắn: config, hai runs, screenshots/links — §6, §14 | 5 — AI soạn, HUMAN review/chụp | Báo cáo CI, scopes/counts, commit SHAs/run links | Chưa có |
| HW06-23 | Thiết kế AI-driven test generator; diagram tự thiết kế/vẽ — §7, §11 | 2 — HUMAN diagram, AI hỗ trợ phân tích | File diagram gốc và PNG; phân biệt Mermaid AI trong lịch sử | Có diagram ban đầu; cần SV hoàn thiện |
| HW06-24 | Pseudocode của generator — §7, §14 | 2 — AI soạn, HUMAN review | Pseudocode .md/.py khớp thiết kế | Có pseudocode trong skill; chưa duyệt bản nộp riêng |
| HW06-25 | Skill reusable được khuyến khích — §7 | 2 — AI tạo, HUMAN review | Skills, contract, test tích hợp | Có skills đã review nội dung; chưa kiểm chứng generator end-to-end |
| HW06-26 | Video YouTube demo sinh test cho một API được khuyến khích — §7 | 5 — HUMAN quay/đăng, AI chuẩn bị | Video thật và URL | SV chọn thực hiện; chưa quay |
| HW06-27 | AI Audit Report bắt buộc; công cụ/thời gian/prompt/output từng tương tác — §2, §9 | Liên tục — AI sync, HUMAN review | Audit .md/.pdf, log nguyên văn, mapping và verdict | Có audit/logger; sẽ mở rộng theo artifact |
| HW06-28 | AI Critique 200–300 từ, lỗi/thiếu/nguyên nhân/bài học — §10 | 5 — HUMAN nhận xét, AI biên tập | Bản critique .md/.pdf được SV duyệt | Chưa viết |
| HW06-29 | Commit riêng từng bước; git log file text — §12 | Mọi mốc — HUMAN commit, AI xuất log thật | Commits analysis/generation/audit/extension/execution/bugs; git-log.txt | Giai đoạn 0 đã commit/push 729f896; các mốc tiếp theo chưa thực hiện |
| HW06-30 | Main report Markdown + PDF, có API testing và audit — §14 | 5 — AI soạn/render, HUMAN review | Report .md/.pdf, phụ lục và liên kết | Chưa có main report HW06 |
| HW06-31 | Excel test cases và test summary — §14 | 5 — AI tạo, HUMAN kiểm tra | Workbook, dữ liệu khớp canonical cases và raw results | Chưa tạo |
| HW06-32 | Public GitHub repository chứa collections/scripts/reports — §14 | 1/cuối bài — HUMAN + AI | Repo URL công khai và files mở được | Đã xác minh repo PUBLIC và origin/main có commit Giai đoạn 0; baseline/test artifacts chưa publish |
| HW06-33 | README có self-assessment và counts API/generated/added/executed/pass/fail/bugs — §14 | 5/cuối bài — AI tổng hợp, HUMAN tự chấm | README và số liệu có căn cứ | Có khung ban đầu, chưa tự chấm |
| HW06-34 | Thang điểm 30/30/30/10 và tổng 100 — §15 | Cuối bài — HUMAN | Bảng tự chấm theo 4 tiêu chí | Chưa tự chấm |
| HW06-35 | ZIP đúng tên MSSV_HW06_AI_API_điểm-3-chữ-số.zip, đủ hồ sơ — §14, §17 | Cuối bài — AI kiểm kê/đóng gói, HUMAN kiểm tra/nộp | 23120355_HW06_AI_API_<000–100>.zip; đủ file bắt buộc | Chưa đóng gói |
| HW06-36 | Disclosure, độc lập bài làm kể cả prompts; nộp Moodle đúng hạn — §9, template, §14, §17 | Cuối bài — HUMAN | Disclosure được xác nhận/ký, kiểm tra độc lập và biên nhận nộp | Chưa ký/nộp |
| HW06-37 | Có thể vấn đáp: 30% SV, 5–7 phút tuần sau deadline — §13 | Sau bàn giao — HUMAN, AI hỗ trợ luyện | SV giải thích được test/oracle/bug/CI/AI decisions thật | Chưa đến giai đoạn |
| HW06-38 | OpenAPI chuyển đổi tùy chọn; AI sinh thì phải audit — §14 | Khi có nhu cầu — AI + HUMAN | File .yaml/.json và audit nếu thực hiện | Tùy chọn; chưa chọn |
| HW06-39 | LLM testing tools tùy chọn; khai báo công cụ thật — §8 | Khi có nhu cầu — AI + HUMAN | Tên công cụ, output và disclosure nếu dùng | Tùy chọn; chưa chọn |

## Quy tắc nghiệm thu xuyên suốt

- Requirement coverage không suy ra từ số case; phải có assertion có căn cứ và đường setup khả thi.
- Tách designed/executed/verified, human verdict và execution status. Observation-only không tự có Pass/Fail.
- Không sửa expected để khớp SUT; không sửa SUT để tạo run xanh.
- Hai commit CI được tạo tuần tự từ kết quả thật, không tái dựng lịch sử sau khi làm xong toàn bộ bài.
- Ghi rõ run 1 có 2 case, run 2 có 3 case; full suite cuối có báo cáo riêng.
- Hình header, Newman output và diagram phải có nguồn thật đúng quy định §11.
- Thiếu tài liệu bắt buộc bị quy định 0 điểm; checklist cuối phải kiểm từng file/link, không chỉ đếm tổng.

````

### README.md

````text
# HW06 — API Testing

Sinh viên: **Võ Hữu Thắng — 23120355**. Lớp/khóa và deadline: sinh viên sẽ bổ sung sau.

## Trạng thái thực hiện

**Giai đoạn 1 — môi trường đã kiểm tra, chờ sinh viên review/import Postman và commit baseline.** Commit Giai đoạn 0 `729f896` đã có trên origin/main. Chưa sinh/chạy bộ test nghiệp vụ HW06.

| Pool | Tính năng | API mục tiêu |
|---|---|---|
| A | FR-04 Profile | `PUT /api/users/me` |
| B | FR-08 Checkout | `POST /api/checkout` |
| C | FR-15 Cập nhật sản phẩm | `PUT /api/products/:id` |

Sinh viên đã xác nhận bộ ba không trùng nhóm. Báo cáo HW02 chỉ được dùng để xác định tính năng/pool; HW06 thiết kế test mới từ SRS và API contract hiện tại.

## Tài liệu điều hướng

- [Plan đã chốt](docs/HW06-PLAN.md).
- [Phạm vi và bàn giao Giai đoạn 0](docs/phase-00-scope.md).
- [Checklist yêu cầu và bằng chứng](docs/requirements-checklist.md).
- [Môi trường, lệnh chạy và bàn giao Giai đoạn 1](docs/phase-01-environment.md).
- [HTML smoke hạ tầng](evidence/environment/newman-smoke.html), [console](evidence/environment/newman-smoke-console.txt) và [verification](evidence/environment/phase-01-verification.json).
- [Tiến độ có cấu trúc](docs/progress.json) và [baseline nguồn SUT](docs/sut-baseline.json).
- [AI Audit Report](AI-Audit-Report.md) và [nhật ký liên tục](audit-evidence/live-conversation.md).
- [Đề bài](2026.HW06.API%20Testing_En.pdf).

## Quy trình

Mỗi chặng: HUMAN đưa yêu cầu → AI thực hiện → HUMAN review/quyết định → AI sửa theo phản hồi → HUMAN commit/push → chuyển chặng. Generation, human audit, human extension và execution của mỗi API có mốc commit riêng.

Giữ nguyên SUT. CI tăng dần: commit đầu có hai case thật đang pass; commit sau thêm một case tái hiện bug thật để có đúng một case fail; sau đó tiếp tục full suite và ghi toàn bộ kết quả. Báo cáo ghi đúng số case của từng run.

## Test summary — chưa có kết quả thực thi

| Chỉ số | Hiện tại |
|---|---|
| API mục tiêu đã chọn | 3 |
| Test case AI đã sinh cho HW06 | 0 |
| Test case HUMAN tự bổ sung cho HW06 | 0 |
| Test case HW06 đã thực thi | 0 |
| Pass / Fail từ thực thi HW06 | 0 / 0 |
| Bug HW06 đã tái hiện/xác nhận | 0 |
| Newman của bộ test nghiệp vụ / CI runs HW06 | Chưa chạy |
| Newman smoke hạ tầng riêng | 1 request, 2 assertions, 0 failures; không tính vào số case bài tập |

Các số 0 chỉ phản ánh chưa thực hiện, không phải hệ thống không có lỗi hoặc bài đã đạt yêu cầu. Các unit tests của audit logger không tính là test API HW06.

## Tự đánh giá — HUMAN điền cuối bài

| Tiêu chí | Điểm tối đa | Điểm SV tự chấm |
|---|---|---|
| API-A: generate + audit + extend + execute + bugs | 30 | Chưa chấm |
| API-B: generate + audit + extend + execute + bugs | 30 | Chưa chấm |
| API-C: generate + audit + extend + execute + bugs | 30 | Chưa chấm |
| AI-driven API test generator | 10 | Chưa chấm |
| Tổng | 100 | Chưa chấm |

Link repository theo cấu hình origin: [vhthawng/software-testing-hw06](https://github.com/vhthawng/software-testing-hw06). Đã xác minh PUBLIC và truy cập được bằng GitHub CLI trong Giai đoạn 1.

````

### docs/phase-00-scope.md

````text
# Giai đoạn 0 — Phạm vi và đầu vào HW06

Ngày lập: 07/12/2026, Asia/Bangkok. Trạng thái: **COMMITTED_ON_ORIGIN**. Chưa chuyển sang thiết lập môi trường hoặc sinh test case.

## 1. Thông tin đã được sinh viên cung cấp

| Mục | Giá trị | Tình trạng |
|---|---|---|
| Họ tên | Võ Hữu Thắng | SV cung cấp trong chat |
| MSSV / giá trị StudentID | `23120355` | Dùng cho `X-Student-Id` khi tạo suite |
| Lớp / khóa | Chưa cung cấp | SV quyết định điền sau |
| Deadline Moodle | Chưa cung cấp | SV quyết định điền sau; phải chốt trước lịch nộp |
| Bộ ba không trùng thành viên nhóm | SV xác nhận không trùng | Đã xác nhận trong chat |
| Công cụ | Postman + Newman, HTML reporter | Phương án đã chọn; thiết lập ở Giai đoạn 1 |
| Thực thi | SUT gốc; fixture riêng và localhost được phép | Chưa khởi chạy trong giai đoạn này |
| Sửa SUT | Giữ nguyên SUT; lỗi thật báo GitHub Issues kèm ảnh | Đã chốt |
| Commit/push | Sinh viên thực hiện theo từng mốc | AI chuẩn bị artifact và đề xuất message |
| Video demo | Có, demo generator cho một API | SV quay và đăng YouTube |

## 2. Ba API mục tiêu

| Mã làm việc | Pool / tính năng | Endpoint mục tiêu | Căn cứ yêu cầu hiện tại |
|---|---|---|---|
| API-A | Pool A — FR-04 Profile | `PUT /api/users/me` | FR-04, SEC-02, SEC-06; API specification mục 2.2 |
| API-B | Pool B — FR-08 Checkout | `POST /api/checkout` | FR-08, SEC-02; liên hệ FR-10 khi thiết kế workflow đơn hàng; API specification mục 4.3 |
| API-C | Pool C — FR-15 Product Management, thao tác cập nhật | `PUT /api/products/:id` | FR-12, FR-15, SEC-02, SEC-03; API specification mục 3.3 |

Phạm vi là backend API. Mobile và các hành vi chỉ thuộc UI không được tự coi là validation API. Product CRUD là phạm vi rộng trong HW02; HW06 đã được SV chốt cụ thể thành **PUT cập nhật**, không lấy toàn bộ CRUD làm ba API khác nhau.

Các request phụ trợ như đăng nhập, đọc profile/product, danh mục, giỏ và đơn hàng chỉ được bổ sung vào setup/oracle/workflow khi có mục tiêu rõ. Ghi riêng khỏi ba API mục tiêu; không dùng chúng để tăng số API đã chọn. Với FR-10, bước phân tích phải chỉ ra chuỗi setup/event/assertion và endpoints phụ trợ cần thiết; chỉ tạo đơn chưa chứng minh đã phủ cả lifecycle.

## 3. Nguồn và giới hạn sử dụng

| Nguồn | Vai trò | Cách sử dụng |
|---|---|---|
| [Đề HW06](../2026.HW06.API%20Testing_En.pdf) | Yêu cầu bài tập và bằng chứng nộp | Nguồn cho checklist và kế hoạch |
| [SRS hiện tại](../eshop-sut/README.md) | Quy tắc nghiệp vụ | Nguồn expected có dẫn FR/SEC |
| [API specification hiện tại](../eshop-sut/api_specification.md) | Endpoint, tham số và giao tiếp được mô tả | Nguồn request và schema/status nếu có định nghĩa |
| [Setup guide](../eshop-sut/setup_guide.md) | Cách dựng môi trường | Không dùng làm oracle thay SRS |
| Báo cáo HW02 do SV gửi | Chọn tính năng/pool | Chỉ dùng statement phạm vi ở dòng 7: A04 Profile, B08 Checkout, C15 Product Management, D Mobile Register; HW06 bỏ D |
| Hai PDF trong `resources/` | Phương pháp Decision Table và State Transition | Đối chiếu kỹ thuật, không tạo nghiệp vụ mới |

Đường dẫn nguồn HW02: `D:/university/software-testing/HW02/23120355_HW02_AI_DomainTesting_100/report.md`.

Theo yêu cầu SV, **không chuyển test cases, expected, assumptions/quyết định nghiệp vụ cũ, bugs, kết quả, điểm số hoặc cấu trúc báo cáo HW02 sang HW06**. Source registry của bước thiết kế test chỉ đưa nội dung đặc tả hiện tại vào oracle; báo cáo cũ được gắn vai trò `feature-selection-only`.

## 4. Các điểm phải xử lý ở giai đoạn tiếp theo

Đây là danh sách đầu vào/gap ban đầu, chưa phải ma trận Domain, test cases hoặc bug report.

| ID | Nội dung | Nguồn / tình trạng | Bước xử lý |
|---|---|---|---|
| IN-01 | Lớp/khóa và deadline | SV chủ động để điền sau | SV bổ sung; chưa điền thay |
| IN-02 | Đọc bài giảng API Testing | SV đã xác nhận đọc trong chat ngày 07/12/2026 | Đã hoàn tất việc đọc; nguồn phương pháp trong workspace hiện có Decision Table/State Transition |
| GAP-01 | Response schemas và status/error variants của ba operation chưa được mô tả đầy đủ | API specification có cách gọi nhưng không đủ contract response chi tiết | Phân tích schema theo phần có nguồn; ghi gap, không tự lấy response/code làm chuẩn |
| GAP-02 | Các quy tắc input chưa mô tả phải tách khỏi SPEC constraints | Đối chiếu riêng FR-04/FR-08/FR-15 và contract | Phân tích từng parameter ở 3.1; không nhập assumptions từ HW02 |
| GAP-03 | Hành vi giao tiếp khi client total không có authority | FR-08 yêu cầu backend tính đúng; cách trả lỗi/tiếp tục cần căn cứ riêng | Không tự chốt reject/ignore từ bài cũ |
| GAP-04 | Applicability và cách quan sát SEC-01–SEC-07 | Ba API chỉ liên quan trực tiếp một phần security requirements | Lập matrix áp dụng/không áp dụng/chưa xác minh, có lý do; chưa tuyên bố đủ security coverage |
| GAP-05 | FR-10 và supporting endpoints trong workflow checkout | Cần thiết kế setup và assertions cho chuyển trạng thái | Chốt model từ đặc tả hiện tại khi phân tích API-B; không nhận coverage từ setup không được kiểm tra |
| ENV-01 | Thông tin tài khoản demo giữa setup guide và SRS có khác biệt | Chỉ là điểm cần xác minh fixture | Giai đoạn 1 xác minh seed/cách tạo account; không đổi expected theo implementation |
| ENV-02 | Công cụ/kết nối cần xác minh tại thời điểm dựng môi trường | Chưa cài Newman/chưa chạy backend trong lượt này | Giai đoạn 1 kiểm tra phiên bản, GitHub và readiness |

## 5. Baseline thực tế

- Git HEAD lúc khảo sát: `70b2f61` (`first commit`); phần lớn artifacts hiện có còn untracked.
- [Snapshot SUT](sut-baseline.json) ghi SHA-256 theo file tại thời điểm này, không phải kết quả thực thi hoặc revision upstream đã xác minh.
- Các skills và audit hiện có không được tính thành test cases HW06 đã chạy.
- Root README là trang điều hướng/progress, chưa phải báo cáo cuối đã tự chấm.
- Tại thời điểm lập baseline nguồn: chưa cài dependencies, seed/reset DB, gọi API hoặc tạo collection/CI/bug issue. Commit tài liệu sau khi được SV duyệt được xác định bằng Git history; push chưa được thực hiện.

## 6. Bàn giao HUMAN và điều kiện đóng Giai đoạn 0

- [x] SV chọn bộ ba theo pool từ HW02, chốt API-C là PUT và xác nhận không trùng nhóm.
- [x] Đã ghi MSSV/họ tên; lớp/deadline được phép bổ sung sau.
- [x] Đã lưu plan CI tăng dần và checklist đề bài.
- [x] Có baseline hash nguồn; giữ nguyên SUT.
- [x] SV xác nhận đã review checklist, đồng ý kế hoạch và yêu cầu commit Giai đoạn 0; xem [bằng chứng nguyên văn](phase-00-review.json).
- [x] SV xác nhận đã đọc bài giảng API Testing trước khi bắt đầu thiết kế test chính.
- [x] SV ủy quyền AI thực hiện commit local tài liệu Giai đoạn 0 trong lượt này; SHA thực tế xem Git history.
- [x] Đã xác minh commit 729f896 có trên origin/main trong Giai đoạn 1; xem command results của môi trường.

Quy trình commit tài liệu đã được SV duyệt; lần này AI được ủy quyền chạy commit local. Các mốc sau vẫn theo phân công HUMAN, trừ khi SV giao lại:

```powershell
git add -- README.md docs/HW06-PLAN.md docs/requirements-checklist.md docs/phase-00-scope.md docs/progress.json docs/sut-baseline.json docs/phase-00-review.json
git diff --cached --stat
git diff --cached
git commit -m "docs: finalize phase 0 scope and execution plan"
```

Đây là commit tài liệu Giai đoạn 0. Baseline đầy đủ của skills/SUT/audit cùng ignore rules sẽ chuẩn bị ở Giai đoạn 1 để SV kiểm tra trước khi stage; không dùng `git add .` cho toàn bộ working tree hiện tại.

Sau review/commit, chỉ chuyển sang **Giai đoạn 1 — baseline và môi trường**; chưa chạy toàn bộ bài.

````
