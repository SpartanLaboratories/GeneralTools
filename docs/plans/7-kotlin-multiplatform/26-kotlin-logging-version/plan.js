/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/GeneralTools",
  "issue": 26,
  "slug": "26-kotlin-logging-version",
  "folder": "docs/plans/7-kotlin-multiplatform/26-kotlin-logging-version",
  "kind": "issue",
  "title": "kotlin-logging 8.0.7",
  "issueTitle": "Depend on kotlin-logging 8.0.7",
  "function": "GeneralTools depends on kotlin-logging 8.0.4, while the organization logs through one version, 8.0.7. This unit, the first of the remaining Kotlin Multiplatform units, moves the dependency to 8.0.7, still a runtime-only (`implementation`) dependency of the JVM variant; brings the README's Logging section to that version; and creates `CHANGELOG.md` with its `[Unreleased]` section, to which each later unit adds its entry. Its proof is a publication comparison in which only the kotlin-logging version differs, both API dumps unchanged.",
  "status": "built",
  "sized": "2026-12-04T04:14:15Z",
  "parent": {
    "issue": 7,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "fix/issue-26-depend-on-kotlin-logging-8-0-7",
  "baseline": {
    "ref": "feat/issue-7-kotlin-multiplatform",
    "sha": "36713b5",
    "date": "2026-11-22"
  },
  "asBuilt": {
    "sha": "b8d27582839986853d1d442470fa07ce7a7accae",
    "merge": "b8d27582839986853d1d442470fa07ce7a7accae",
    "pr": 33,
    "date": "2026-12-04",
    "at": "2026-12-04T05:16:22Z",
    "footprint": {
      "computed": {
        "base": "36713b5",
        "merge": "b8d2758",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 40,
        "add": 25845,
        "del": 761,
        "byKind": {
          "build": {
            "files": 1,
            "add": 1,
            "del": 1
          },
          "documents": {
            "files": 5,
            "add": 453,
            "del": 1
          },
          "boards": {
            "files": 34,
            "add": 25391,
            "del": 759
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 37,
          "add": 25831,
          "del": 759,
          "kinds": {
            "documents": 440,
            "boards": 26150
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 12,
              "add": 17862,
              "del": 569,
              "kinds": {
                "documents": 440,
                "boards": 17991
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/7-kotlin-multiplatform/",
                  "files": 9,
                  "add": 15408,
                  "del": 279,
                  "kinds": {
                    "documents": 440,
                    "boards": 15247
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/7-kotlin-multiplatform/26-kotlin-logging-version/",
                      "files": 5,
                      "add": 10262,
                      "del": 0,
                      "kinds": {
                        "documents": 404,
                        "boards": 9858
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 25,
              "add": 7969,
              "del": 190,
              "kinds": {
                "boards": 8159
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/failure-and-logging-seam/",
                  "files": 3,
                  "add": 771,
                  "del": 35,
                  "kinds": {
                    "boards": 806
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/gradle-build/",
                  "files": 3,
                  "add": 764,
                  "del": 24,
                  "kinds": {
                    "boards": 788
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/geometry-queries/",
                  "files": 3,
                  "add": 764,
                  "del": 19,
                  "kinds": {
                    "boards": 783
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/misc-helpers/",
                  "files": 3,
                  "add": 764,
                  "del": 19,
                  "kinds": {
                    "boards": 783
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/box-model/",
                  "files": 3,
                  "add": 763,
                  "del": 19,
                  "kinds": {
                    "boards": 782
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/geometry-value-core/",
                  "files": 3,
                  "add": 763,
                  "del": 19,
                  "kinds": {
                    "boards": 782
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/color/",
                  "files": 1,
                  "add": 735,
                  "del": 1,
                  "kinds": {
                    "boards": 736
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/desktop-edge/",
                  "files": 1,
                  "add": 735,
                  "del": 1,
                  "kinds": {
                    "boards": 736
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/test-suite/",
                  "files": 1,
                  "add": 735,
                  "del": 1,
                  "kinds": {
                    "boards": 736
                  },
                  "system": null
                }
              ]
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/7-kotlin-multiplatform/26-kotlin-logging-version/dashboard.html",
          "add": 6805,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/dashboard.html",
          "add": 2410,
          "del": 95,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/26-kotlin-logging-version/plan.js",
          "add": 1528,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/26-kotlin-logging-version/plan.json",
          "add": 1525,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/plan.js",
          "add": 1350,
          "del": 92,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/plan.json",
          "add": 1350,
          "del": 92,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 1222,
          "del": 98,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 1150,
          "del": 30,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/failure-and-logging-seam/index.html",
          "add": 760,
          "del": 25,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/gradle-build/index.html",
          "add": 757,
          "del": 18,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/geometry-queries/index.html",
          "add": 755,
          "del": 14,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/misc-helpers/index.html",
          "add": 755,
          "del": 14,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/box-model/index.html",
          "add": 754,
          "del": 14,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/geometry-value-core/index.html",
          "add": 754,
          "del": 14,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/color/index.html",
          "add": 735,
          "del": 1,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/desktop-edge/index.html",
          "add": 735,
          "del": 1,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/test-suite/index.html",
          "add": 735,
          "del": 1,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 616,
          "del": 96,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 616,
          "del": 96,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/26-kotlin-logging-version/plan.md",
          "add": 322,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/26-kotlin-logging-version/final-implementation.md",
          "add": 82,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/impact.md",
          "add": 36,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 15,
          "del": 15,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "CHANGELOG.md",
          "add": 12,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/failure-and-logging-seam/workspace.dsl",
          "add": 5,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/box-model/state.json",
          "add": 7,
          "del": 3,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/geometry-queries/state.json",
          "add": 7,
          "del": 3,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/geometry-value-core/state.json",
          "add": 7,
          "del": 3,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/misc-helpers/state.json",
          "add": 7,
          "del": 3,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/failure-and-logging-seam/state.json",
          "add": 6,
          "del": 3,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/state.json",
          "add": 6,
          "del": 3,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/workspace.dsl",
          "add": 4,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/gradle-build/state.json",
          "add": 4,
          "del": 3,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/gradle-build/workspace.dsl",
          "add": 3,
          "del": 3,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/box-model/workspace.dsl",
          "add": 2,
          "del": 2,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/geometry-queries/workspace.dsl",
          "add": 2,
          "del": 2,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/geometry-value-core/workspace.dsl",
          "add": 2,
          "del": 2,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/misc-helpers/workspace.dsl",
          "add": 2,
          "del": 2,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "README.md",
          "add": 1,
          "del": 1,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build.gradle.kts",
          "add": 1,
          "del": 1,
          "bin": false,
          "kind": "build",
          "system": "gradle-build"
        }
      ],
      "rest": {
        "files": 0,
        "add": 0,
        "del": 0
      }
    }
  },
  "systems": [
    {
      "slug": "gradle-build",
      "name": "Gradle build",
      "slot": 1,
      "top": "Gradle build",
      "status": "built",
      "board": "docs/dashboards/gradle-build/index.html"
    },
    {
      "slug": "failure-and-logging-seam",
      "name": "Failure and logging seam",
      "slot": 2,
      "top": "Failure and logging seam",
      "status": "built",
      "board": "docs/dashboards/failure-and-logging-seam/index.html"
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-04T05:16:22Z",
    "updated": "2026-12-04T05:16:22Z",
    "detail": "Landed in PR #33.",
    "steps": [
      "sizing",
      "plan",
      "branch",
      "implementation",
      "qa",
      "remediation",
      "document",
      "landing",
      "merge",
      "landed"
    ],
    "current": [],
    "questions": [],
    "research": null,
    "interview": [],
    "plan": null,
    "stages": [
      {
        "id": "baseline",
        "name": "Baseline snapshot: resolved versions and publication files before the edit",
        "state": "done",
        "rows": [
          "kotlin-logging-dependency"
        ],
        "started": "2026-12-04T04:42:29Z",
        "finished": "2026-12-04T04:44:27Z",
        "report": "Before the edit every classpath resolved kotlin-logging 8.0.4; after it, 8.0.7 on all seven. The publication comparison shows exactly six one-line version hunks (the POM and module file of the jvm, js and wasmJs publications), nothing under the root publication and no artifact digest changed. The build is green with 392 JVM, 354 JS and 354 Wasm tests, the API dumps and the Yarn lock unchanged. The change set is build.gradle.kts and README.md at one line each, and the new CHANGELOG.md."
      },
      {
        "id": "edit",
        "name": "Edit the dependency and the README, create CHANGELOG.md",
        "state": "done",
        "rows": [
          "kotlin-logging-dependency",
          "readme-logging",
          "changelog"
        ],
        "finished": "2026-12-04T04:44:27Z",
        "report": "Before the edit every classpath resolved kotlin-logging 8.0.4; after it, 8.0.7 on all seven. The publication comparison shows exactly six one-line version hunks (the POM and module file of the jvm, js and wasmJs publications), nothing under the root publication and no artifact digest changed. The build is green with 392 JVM, 354 JS and 354 Wasm tests, the API dumps and the Yarn lock unchanged. The change set is build.gradle.kts and README.md at one line each, and the new CHANGELOG.md."
      },
      {
        "id": "after",
        "name": "After snapshot: resolved versions and the publication comparison",
        "state": "done",
        "rows": [
          "kotlin-logging-dependency"
        ],
        "finished": "2026-12-04T04:44:27Z",
        "report": "Before the edit every classpath resolved kotlin-logging 8.0.4; after it, 8.0.7 on all seven. The publication comparison shows exactly six one-line version hunks (the POM and module file of the jvm, js and wasmJs publications), nothing under the root publication and no artifact digest changed. The build is green with 392 JVM, 354 JS and 354 Wasm tests, the API dumps and the Yarn lock unchanged. The change set is build.gradle.kts and README.md at one line each, and the new CHANGELOG.md."
      },
      {
        "id": "build",
        "name": "Build on every target and the API dumps",
        "state": "done",
        "rows": [
          "kotlin-logging-dependency"
        ],
        "finished": "2026-12-04T04:44:27Z",
        "report": "Before the edit every classpath resolved kotlin-logging 8.0.4; after it, 8.0.7 on all seven. The publication comparison shows exactly six one-line version hunks (the POM and module file of the jvm, js and wasmJs publications), nothing under the root publication and no artifact digest changed. The build is green with 392 JVM, 354 JS and 354 Wasm tests, the API dumps and the Yarn lock unchanged. The change set is build.gradle.kts and README.md at one line each, and the new CHANGELOG.md."
      },
      {
        "id": "change-set",
        "name": "Change set check",
        "state": "done",
        "rows": [
          "kotlin-logging-dependency",
          "readme-logging",
          "changelog"
        ],
        "finished": "2026-12-04T04:44:27Z",
        "report": "Before the edit every classpath resolved kotlin-logging 8.0.4; after it, 8.0.7 on all seven. The publication comparison shows exactly six one-line version hunks (the POM and module file of the jvm, js and wasmJs publications), nothing under the root publication and no artifact digest changed. The build is green with 392 JVM, 354 JS and 354 Wasm tests, the API dumps and the Yarn lock unchanged. The change set is build.gradle.kts and README.md at one line each, and the new CHANGELOG.md."
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-04T05:16:22Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-04T04:14:15Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-04T04:14:15Z",
          "ended": "2026-12-04T04:41:01Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "sized",
            "at": "2026-12-04T04:14:15Z"
          },
          "detail": "Move the kotlin-logging dependency from 8.0.4 to 8.0.7, the organization's one version; update the README's Logging section and start CHANGELOG.md with its Unreleased section.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-04T04:14:15Z"
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-04T04:41:01Z",
          "ended": "2026-12-04T04:42:29Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-04T04:41:01Z"
          },
          "detail": "The plan moves kotlin-logging to 8.0.7 in one build line, names the version in the README and starts CHANGELOG.md, proven by a resolution check and a publication comparison in which only the kotlin-logging version differs.",
          "branch": "fix/issue-26-depend-on-kotlin-logging-8-0-7"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-04T04:42:29Z",
          "ended": "2026-12-04T04:44:27Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-04T04:44:27Z",
            "note": "change-set reported done; Quality Review next"
          },
          "detail": "Before the edit every classpath resolved kotlin-logging 8.0.4; after it, 8.0.7 on all seven. The publication comparison shows exactly six one-line version hunks (the POM and module file of the jvm, js and wasmJs publications), nothing under the root publication and no artifact digest changed. The build is green with 392 JVM, 354 JS and 354 Wasm tests, the API dumps and the Yarn lock unchanged. The change set is build.gradle.kts and README.md at one line each, and the new CHANGELOG.md.",
          "stages": [
            {
              "id": "baseline",
              "name": "Baseline snapshot: resolved versions and publication files before the edit",
              "state": "done",
              "rows": [
                "kotlin-logging-dependency"
              ],
              "started": "2026-12-04T04:42:29Z",
              "finished": "2026-12-04T04:44:27Z",
              "report": "Before the edit every classpath resolved kotlin-logging 8.0.4; after it, 8.0.7 on all seven. The publication comparison shows exactly six one-line version hunks (the POM and module file of the jvm, js and wasmJs publications), nothing under the root publication and no artifact digest changed. The build is green with 392 JVM, 354 JS and 354 Wasm tests, the API dumps and the Yarn lock unchanged. The change set is build.gradle.kts and README.md at one line each, and the new CHANGELOG.md."
            },
            {
              "id": "edit",
              "name": "Edit the dependency and the README, create CHANGELOG.md",
              "state": "done",
              "rows": [
                "kotlin-logging-dependency",
                "readme-logging",
                "changelog"
              ],
              "finished": "2026-12-04T04:44:27Z",
              "report": "Before the edit every classpath resolved kotlin-logging 8.0.4; after it, 8.0.7 on all seven. The publication comparison shows exactly six one-line version hunks (the POM and module file of the jvm, js and wasmJs publications), nothing under the root publication and no artifact digest changed. The build is green with 392 JVM, 354 JS and 354 Wasm tests, the API dumps and the Yarn lock unchanged. The change set is build.gradle.kts and README.md at one line each, and the new CHANGELOG.md."
            },
            {
              "id": "after",
              "name": "After snapshot: resolved versions and the publication comparison",
              "state": "done",
              "rows": [
                "kotlin-logging-dependency"
              ],
              "finished": "2026-12-04T04:44:27Z",
              "report": "Before the edit every classpath resolved kotlin-logging 8.0.4; after it, 8.0.7 on all seven. The publication comparison shows exactly six one-line version hunks (the POM and module file of the jvm, js and wasmJs publications), nothing under the root publication and no artifact digest changed. The build is green with 392 JVM, 354 JS and 354 Wasm tests, the API dumps and the Yarn lock unchanged. The change set is build.gradle.kts and README.md at one line each, and the new CHANGELOG.md."
            },
            {
              "id": "build",
              "name": "Build on every target and the API dumps",
              "state": "done",
              "rows": [
                "kotlin-logging-dependency"
              ],
              "finished": "2026-12-04T04:44:27Z",
              "report": "Before the edit every classpath resolved kotlin-logging 8.0.4; after it, 8.0.7 on all seven. The publication comparison shows exactly six one-line version hunks (the POM and module file of the jvm, js and wasmJs publications), nothing under the root publication and no artifact digest changed. The build is green with 392 JVM, 354 JS and 354 Wasm tests, the API dumps and the Yarn lock unchanged. The change set is build.gradle.kts and README.md at one line each, and the new CHANGELOG.md."
            },
            {
              "id": "change-set",
              "name": "Change set check",
              "state": "done",
              "rows": [
                "kotlin-logging-dependency",
                "readme-logging",
                "changelog"
              ],
              "finished": "2026-12-04T04:44:27Z",
              "report": "Before the edit every classpath resolved kotlin-logging 8.0.4; after it, 8.0.7 on all seven. The publication comparison shows exactly six one-line version hunks (the POM and module file of the jvm, js and wasmJs publications), nothing under the root publication and no artifact digest changed. The build is green with 392 JVM, 354 JS and 354 Wasm tests, the API dumps and the Yarn lock unchanged. The change set is build.gradle.kts and README.md at one line each, and the new CHANGELOG.md."
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-04T04:44:27Z",
          "ended": "2026-12-04T04:52:25Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-04T04:44:27Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "approved",
              "date": "2026-12-04",
              "at": "2026-12-04T04:52:25Z",
              "findings": {
                "test": 0,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 0
              },
              "report": "build/reports/tests/index.html",
              "reportCopy": "7-kotlin-multiplatform/26-kotlin-logging-version/ca070e8d/tests/index.html",
              "note": "No findings. The test review found the existing component tests of the failure helper a sound net for the dependency, and the code review confirmed the six version-only lines in the publication comparison. 1100 tests passed across the three targets (392 JVM, 354 JS, 354 Wasm), none failed or skipped, and the API dump check passed."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-04T04:52:25Z",
          "ended": "2026-12-04T05:15:38Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-04T05:13:56Z",
            "note": "6 of 6 tasks done"
          },
          "detail": "Document: 6 of 6 tasks done; every task done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-04T04:52:25Z",
                "finished": "2026-12-04T04:54:24Z",
                "report": "The build-file comment beside the dependency still holds at 8.0.7; no documentation finding."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "finished": "2026-12-04T04:54:24Z",
                "report": "The build-file comment beside the dependency still holds at 8.0.7; no documentation finding."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-04T04:54:24Z",
                "finished": "2026-12-04T05:03:24Z",
                "report": "The as-built record matches the plan with no deviation, CI passed on the code-landing commit, and the parent's impact record names what the move made no longer current and the follow-up on the 3.0.0 CHANGELOG wording. The README line and the CHANGELOG entry under Unreleased are in the code-landing commit; no version moved."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-04T05:03:24Z",
                "report": "The as-built record matches the plan with no deviation, CI passed on the code-landing commit, and the parent's impact record names what the move made no longer current and the follow-up on the 3.0.0 CHANGELOG wording. The README line and the CHANGELOG entry under Unreleased are in the code-landing commit; no version moved."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-04T05:04:32Z",
                "finished": "2026-12-04T05:12:40Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-04T05:12:40Z",
                "finished": "2026-12-04T05:13:56Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-04T05:15:38Z",
          "ended": "2026-12-04T05:16:12Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-04T05:15:38Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-04T05:16:12Z",
          "ended": "2026-12-04T05:16:22Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-12-04T05:16:12Z",
            "note": "merging PR #33"
          },
          "detail": "Merge: merging it in PR #33."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "approved",
        "date": "2026-12-04",
        "at": "2026-12-04T04:52:25Z",
        "findings": {
          "test": 0,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 0
        },
        "report": "build/reports/tests/index.html",
        "reportCopy": "7-kotlin-multiplatform/26-kotlin-logging-version/ca070e8d/tests/index.html",
        "note": "No findings. The test review found the existing component tests of the failure helper a sound net for the dependency, and the code review confirmed the six version-only lines in the publication comparison. 1100 tests passed across the three targets (392 JVM, 354 JS, 354 Wasm), none failed or skipped, and the API dump check passed."
      }
    ],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": null,
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-04T04:52:25Z",
          "finished": "2026-12-04T04:54:24Z",
          "report": "The build-file comment beside the dependency still holds at 8.0.7; no documentation finding."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "finished": "2026-12-04T04:54:24Z",
          "report": "The build-file comment beside the dependency still holds at 8.0.7; no documentation finding."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-04T04:54:24Z",
          "finished": "2026-12-04T05:03:24Z",
          "report": "The as-built record matches the plan with no deviation, CI passed on the code-landing commit, and the parent's impact record names what the move made no longer current and the follow-up on the 3.0.0 CHANGELOG wording. The README line and the CHANGELOG entry under Unreleased are in the code-landing commit; no version moved."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-04T05:03:24Z",
          "report": "The as-built record matches the plan with no deviation, CI passed on the code-landing commit, and the parent's impact record names what the move made no longer current and the follow-up on the 3.0.0 CHANGELOG wording. The README line and the CHANGELOG entry under Unreleased are in the code-landing commit; no version moved."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-04T05:04:32Z",
          "finished": "2026-12-04T05:12:40Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-04T05:12:40Z",
          "finished": "2026-12-04T05:13:56Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the parent's research",
      "date": "2026-11-22",
      "ref": "../research/README.md#logging",
      "note": "The parent's verified research: kotlin-logging 8.0.7 as an `implementation` dependency, raising no consumer's stdlib floor."
    },
    {
      "column": "considered",
      "label": "Architecture signed off",
      "date": "2026-11-22",
      "ref": "../architecture.md#112-remaining-units-and-landing-order",
      "note": "The parent's architecture: this unit first in the landing order, its scope and what it leaves provable."
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-04",
      "ref": "plan.md",
      "note": "One line of the build, one line of the README and a new `CHANGELOG.md`, proved by the resolved version on seven classpaths and a publication comparison in which only the kotlin-logging version differs; no version moves."
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-04",
      "ref": "PR #33",
      "note": "merged as b8d2758"
    }
  ],
  "trail": [
    {
      "date": "2026-12-04",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-04",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Branch `fix/issue-26-depend-on-kotlin-logging-8-0-7` cut; implementation starts at baseline"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Implementation done (5 stages); Quality Review next"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Quality Review 1: approved"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Document: 4 of 6 tasks done"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Document: every task done"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Merge: merging it in PR #33",
      "ref": "PR #33"
    },
    {
      "date": "2026-12-04",
      "column": "built",
      "label": "Landed in PR #33, merge b8d2758",
      "ref": "PR #33"
    }
  ],
  "rows": [
    {
      "id": "kotlin-logging-dependency",
      "group": "Build",
      "name": "The kotlin-logging dependency",
      "system": "gradle-build",
      "where": "build.gradle.kts",
      "gap": {
        "kind": "debt",
        "summary": "The common source set depends on kotlin-logging 8.0.4, not 8.0.7, the latest release and the organization's one version. Every later unit would log through, and be compared against, a version that does not ship.",
        "evidence": [
          "`build.gradle.kts:74` — `implementation(\"io.github.oshai:kotlin-logging:8.0.4\")`, runtime-only on the JVM variant",
          "`architecture.md` §3.4 — 8.0.7 is the latest release and the organization's one version; its JVM artifact requires kotlin-stdlib 2.1.21, as 8.0.4's does"
        ],
        "source": "../architecture.md §3.4",
        "link": "../architecture.md#34-verified-outside-world-facts-the-design-rests-on"
      },
      "options": [
        {
          "id": "first-unit",
          "name": "Move to 8.0.7 as the first unit, a runtime-only dependency as before",
          "verdict": "accepted",
          "why": "Everything after it then logs through, and is compared against, the version that ships; the publication comparison shows only the kotlin-logging version changing.",
          "source": "../architecture.md §11.2",
          "link": "../architecture.md#112-remaining-units-and-landing-order",
          "summary": "Only the version at `build.gradle.kts:74` moves: the declaration stays in `commonMain`, an exact version and `implementation`, so kotlin-logging stays in the runtime variants only and in no signature."
        },
        {
          "id": "own-logging",
          "name": "Per-platform `expect`/`actual` logging or an in-house reporter instead of kotlin-logging",
          "verdict": "declined",
          "why": "More code per platform, and the JVM side would have to re-implement the slf4j bridge so consumers' backends keep working.",
          "wins": "If kotlin-logging's startup line or maintenance became unacceptable.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "kotlin-logging moves from 8.0.4 to 8.0.7 in the common source set, an exact version that stays an `implementation` dependency and never `api`.",
            "ref": "plan.md#dependency-declaration",
            "excerpt": {
              "ref": "plan.md#dependency-declaration",
              "heading": "Dependency declaration",
              "paragraph": "`build.gradle.kts:74`, the one line of the build that changes. Only the version moves:",
              "hash": "8c1df80224fd"
            }
          },
          {
            "text": "The resolved version is 8.0.7 on the compile and runtime classpaths of every target.",
            "ref": "plan.md#the-proof",
            "excerpt": {
              "ref": "plan.md#the-proof",
              "heading": "The proof",
              "paragraph": "Run every command from the repository root, on one machine, in one checkout, in sequence. A klib records absolute source paths, so two checkouts give different klib digests in the module files.",
              "hash": "4b61382f403d"
            }
          },
          {
            "text": "In the publication comparison only the kotlin-logging version differs, and it stays a run-time-only dependency of the target publications.",
            "ref": "plan.md#the-proof",
            "excerpt": {
              "ref": "plan.md#the-proof",
              "heading": "The proof",
              "paragraph": "Run every command from the repository root, on one machine, in one checkout, in sequence. A klib records absolute source paths, so two checkouts give different klib digests in the module files.",
              "hash": "4b61382f403d"
            }
          },
          {
            "text": "Both API dumps stay unchanged and the build stays green on every target.",
            "ref": "plan.md#the-proof",
            "excerpt": {
              "ref": "plan.md#the-proof",
              "heading": "The proof",
              "paragraph": "Run every command from the repository root, on one machine, in one checkout, in sequence. A klib records absolute source paths, so two checkouts give different klib digests in the module files.",
              "hash": "4b61382f403d"
            }
          }
        ],
        "defense": "A dependency bump in the build, one line of it. The scope does not change, so neither API dump changes and the published files differ only in the version; no floor moves, since 8.0.7 requires the same `kotlin-stdlib` 2.1.21 as 8.0.4 and keeps its classes within the Java 17 floor. None of the differences between the two releases reaches a call this library makes.",
        "steps": [
          {
            "id": "1",
            "what": "Take the baseline readings of the resolved version and of the publication files before the first edit, and keep the generated files outside the repository.",
            "files": [],
            "check": "Check A reads 8.0.4 on all seven classpaths, and the publication files carry 8.0.4 at six lines",
            "link": "plan.md#order-of-work"
          },
          {
            "id": "2",
            "what": "Change the version at `build.gradle.kts:74` from 8.0.4 to 8.0.7.",
            "files": [
              "build.gradle.kts"
            ],
            "check": "`git diff --stat` shows `build.gradle.kts` at one line changed",
            "link": "plan.md#dependency-declaration"
          },
          {
            "id": "3",
            "what": "Take the same readings after the edit: the resolved version on every classpath and the publication comparison.",
            "files": [],
            "check": "Check A reads 8.0.7 on all seven classpaths; check B shows exactly six version-only hunks and nothing under `kotlinMultiplatform/`",
            "link": "plan.md#the-proof"
          },
          {
            "id": "4",
            "what": "Build on every target and hold both API dumps and the Yarn lock unchanged.",
            "files": [],
            "check": "`./gradlew build` succeeds with `checkKotlinAbi` passing, `api` and `kotlin-js-store` unchanged, and 392, 354 and 354 tests with none failing or skipped",
            "link": "plan.md#the-proof"
          }
        ],
        "tests": [
          "No test class is added: nothing observable differs, and a test that pins 8.0.7 would write the version a second time",
          "component — `FailureTest` with `RecordingKLogger`, unchanged, on all three targets",
          "integration — `FailureSitesLoggingTest`, `TwoDoublesDivisionLoggingTest`, `ArithmeticDivisionLoggingTest` and `EvaluateListLoggingTest`, unchanged: the real kotlin-logging, slf4j and logback path",
          "The whole `./gradlew build`: 392 tests in `jvmTest` and 354 in each of `jsNodeTest` and `wasmJsNodeTest`"
        ],
        "risks": [
          "`RecordingKLogger` implements `KLogger`: 8.0.7 adds a default member and no abstract one, so it compiles; a later release that adds an abstract member breaks it, and the repair belongs in the fake",
          "The caller information of events logged through `logger.at(...)` changes on a location-aware slf4j backend; this library never calls it",
          "A consumer of 3.0.0 gets kotlin-logging 8.0.7 at run time only, and a graph that asks for a newer one keeps it",
          "CI runs only on the push; nothing in the change is platform-specific",
          "The version stays a literal in the build script until #24 writes it once in the catalog",
          "The publication comparison holds only on one machine and one path, so both sides are built in the same checkout, in sequence"
        ],
        "source": "plan.md Requirements, Root cause, Dependency declaration, Regression test, Risks",
        "link": "plan.md#dependency-declaration"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`commonMain` declares `io.github.oshai:kotlin-logging:8.0.7` at `build.gradle.kts:74`, still an exact version and `implementation`; only the version moved, and no other build line changed.",
            "state": "as-planned"
          },
          {
            "text": "kotlin-logging resolved to 8.0.4 on all seven classpaths before the edit and to 8.0.7 on all seven after it: the compile and runtime classpaths of `jvm`, `js` and `wasmJs`, and the JVM test runtime classpath.",
            "state": "as-planned"
          },
          {
            "text": "The publication comparison showed exactly six one-line version hunks, in the POM and module file of the `jvm`, `js` and `wasmJs` publications, nothing under the root publication and no artifact digest changed, so the dependency kept its run-time-only place.",
            "state": "as-planned"
          },
          {
            "text": "Both API dumps and the Yarn lock were unchanged, and the build was green on every target with 392 JVM, 354 JS and 354 Wasm tests.",
            "state": "as-planned"
          }
        ],
        "files": [
          "build.gradle.kts"
        ],
        "tests": "none added or amended; the whole build passed with 392 tests in `jvmTest` and 354 in each of `jsNodeTest` and `wasmJsNodeTest`",
        "verified": "Check A read 8.0.7 on all seven classpaths; check B gave six version-only hunks; `api` and `kotlin-js-store` unchanged; `git diff --stat` shows `build.gradle.kts` at one line."
      }
    },
    {
      "id": "readme-logging",
      "group": "Documentation",
      "name": "The README's Logging section",
      "system": "failure-and-logging-seam",
      "where": "README.md",
      "gap": {
        "kind": "debt",
        "summary": "The README's Logging section says GeneralTools logs through kotlin-logging 8.0.4, which becomes untrue once the dependency moves.",
        "evidence": [
          "`README.md:269` — \"GeneralTools logs through kotlin-logging 8.0.4.\""
        ],
        "source": "../architecture.md §8.1",
        "link": "../architecture.md#81-this-repository"
      },
      "options": [
        {
          "id": "same-change",
          "name": "Update the Logging section in the same change",
          "verdict": "accepted",
          "why": "Each unit updates what it makes untrue in the README in the same change; this unit and the JVM-logging unit own the Logging section.",
          "source": "../architecture.md §8.1",
          "link": "../architecture.md#81-this-repository"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README's Logging section names 8.0.7 and nothing else in the section changes.",
            "ref": "plan.md#readme",
            "excerpt": {
              "ref": "plan.md#readme",
              "heading": "README",
              "paragraph": "`README.md:269`: `8.0.4` becomes `8.0.7`, in place and character for character, so the wrapping of the paragraph holds. Nothing else in the Logging section (`README.md:267-288`) changes, and each statement in it still holds at 8.0.7:",
              "hash": "cf4d5ab7871c"
            }
          }
        ],
        "defense": "Documentation only: one figure in the Logging section, changed in place character for character so the paragraph's wrapping holds. Every other statement of the section still holds at 8.0.7: its sources are not among the differences between the two releases, and the console output of the three test tasks is identical at both versions.",
        "steps": [
          {
            "id": "2",
            "what": "Change `8.0.4` to `8.0.7` at `README.md:269`.",
            "files": [
              "README.md"
            ],
            "check": "`git diff --stat` shows `README.md` at one line changed",
            "link": "plan.md#readme"
          }
        ],
        "tests": [
          "none: documentation"
        ],
        "risks": [
          "The statement that the JVM-only helpers log through slf4j directly stays true only until #20 changes those files"
        ],
        "source": "plan.md README",
        "link": "plan.md#readme"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`README.md:269` names kotlin-logging 8.0.7, changed in place character for character; no other line of the Logging section changed.",
            "state": "as-planned"
          }
        ],
        "files": [
          "README.md"
        ],
        "tests": "none: documentation",
        "verified": "`git diff --stat` shows `README.md` at one line changed."
      }
    },
    {
      "id": "changelog",
      "group": "Documentation",
      "name": "CHANGELOG.md",
      "system": "gradle-build",
      "where": "CHANGELOG.md",
      "gap": {
        "kind": "missing",
        "summary": "The repository has no `CHANGELOG.md`, so the remaining units have nowhere to record their changes ahead of the 3.0.0 release.",
        "evidence": [
          "`CHANGELOG.md` — absent at the baseline"
        ],
        "source": "../architecture.md §8.1",
        "link": "../architecture.md#81-this-repository"
      },
      "options": [
        {
          "id": "keep-a-changelog",
          "name": "Create it in the Keep a Changelog layout, with an `[Unreleased]` section and this unit's entry",
          "verdict": "accepted",
          "why": "The first remaining landing creates it; each later landing adds its own entry, and the release turns the section into `[3.0.0]`. It names each change in a line and links the README's migration notes rather than repeating them.",
          "source": "../architecture.md §8.1",
          "link": "../architecture.md#81-this-repository"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`CHANGELOG.md` is created at the repository root in the Keep a Changelog layout, with an `[Unreleased]` section.",
            "ref": "plan.md#changelog",
            "excerpt": {
              "ref": "plan.md#changelog",
              "heading": "Changelog",
              "paragraph": "Create `CHANGELOG.md` at the repository root with this content. It is the Keep a Changelog layout of the organization repository's `CHANGELOG.md`, without a Semantic Versioning sentence, since the versions here follow `Major.Feature.MinorChange`:",
              "hash": "da7047d87b80"
            }
          },
          {
            "text": "Its first entry, under Changed, records the move to kotlin-logging 8.0.7 as an internal dependency that consumers get at run time only.",
            "ref": "plan.md#changelog",
            "excerpt": {
              "ref": "plan.md#changelog",
              "heading": "Changelog",
              "paragraph": "Create `CHANGELOG.md` at the repository root with this content. It is the Keep a Changelog layout of the organization repository's `CHANGELOG.md`, without a Semantic Versioning sentence, since the versions here follow `Major.Feature.MinorChange`:",
              "hash": "da7047d87b80"
            }
          }
        ],
        "defense": "Documentation only: a new file in the organization repository's Keep a Changelog layout, without a Semantic Versioning sentence, since the versions here follow `Major.Feature.MinorChange`. The entry sits under `Changed` because it changes an existing dependency; each later landing adds its own entry under `[Unreleased]`, and the release turns the section into `[3.0.0]`.",
        "steps": [
          {
            "id": "2",
            "what": "Create `CHANGELOG.md` at the repository root with its `[Unreleased]` section and this change's entry under `Changed`.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "`git status --porcelain` lists `build.gradle.kts`, `README.md`, `CHANGELOG.md` and the plan, and nothing else but the generated board files",
            "link": "plan.md#changelog"
          }
        ],
        "tests": [
          "none: documentation"
        ],
        "risks": [
          "8.0.4 never shipped, since 2.2.0 has no kotlin-logging, so the `[3.0.0]` section should word the logging dependency for a reader who never saw 8.0.4; that is left to the units that write the logging entries (#30) and the `[3.0.0]` section (#31)"
        ],
        "source": "plan.md Changelog, Risks",
        "link": "plan.md#changelog"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`CHANGELOG.md` was created at the repository root in the Keep a Changelog layout, without a Semantic Versioning sentence, with an `[Unreleased]` section.",
            "state": "as-planned"
          },
          {
            "text": "Its first entry, under `Changed`, records kotlin-logging 8.0.7 in place of 8.0.4 as an internal dependency that consumers get at run time only, with no public API change.",
            "state": "as-planned"
          }
        ],
        "files": [
          "CHANGELOG.md"
        ],
        "tests": "none: documentation",
        "verified": "The change set is `build.gradle.kts` and `README.md` at one line each, and the new `CHANGELOG.md`."
      }
    }
  ],
  "impact": null,
  "tests": {
    "base": "36713b5",
    "updated": "2026-12-04T04:52:25Z",
    "added": [],
    "amended": [],
    "relevant": [
      {
        "class": "com.spartanlabs.testing.component.generaltools.AsUrlTest",
        "testSet": "component",
        "path": "src/jvmTest/kotlin/com/spartanlabs/testing/component/generaltools/AsUrlTest.kt",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.generaltools.ColorTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/generaltools/ColorTest.kt",
        "tests": 228,
        "result": {
          "state": "passed",
          "passed": 228,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 76 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.generaltools.FailureTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/generaltools/FailureTest.kt",
        "tests": 33,
        "rows": [
          "kotlin-logging-dependency"
        ],
        "result": {
          "state": "passed",
          "passed": 33,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 11 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.generaltools.LoggerTimeTest",
        "testSet": "component",
        "path": "src/jvmTest/kotlin/com/spartanlabs/testing/component/generaltools/LoggerTimeTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.component.generaltools.MiscTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/generaltools/MiscTest.kt",
        "tests": 48,
        "result": {
          "state": "passed",
          "passed": 48,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 16 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.AxisAlignedBoxAccessorContractTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/AxisAlignedBoxAccessorContractTest.kt",
        "tests": 12,
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 4 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.AxisAlignedBoxContainsTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/AxisAlignedBoxContainsTest.kt",
        "tests": 21,
        "result": {
          "state": "passed",
          "passed": 21,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 7 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.AxisAlignedBoxTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/AxisAlignedBoxTest.kt",
        "tests": 18,
        "result": {
          "state": "passed",
          "passed": 18,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 6 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.BoxFailureMessagesTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/BoxFailureMessagesTest.kt",
        "tests": 15,
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 5 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.BoxIntersectionAgreementTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/BoxIntersectionAgreementTest.kt",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 2 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.BoxPrimitiveReadsTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/BoxPrimitiveReadsTest.kt",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 3 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.CenteredBoxTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/CenteredBoxTest.kt",
        "tests": 24,
        "result": {
          "state": "passed",
          "passed": 24,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 8 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.CompoundAssignmentWithoutArithmeticImportTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/CompoundAssignmentWithoutArithmeticImportTest.kt",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 2 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.ImmutableRectangleTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/ImmutableRectangleTest.kt",
        "tests": 54,
        "result": {
          "state": "passed",
          "passed": 54,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 18 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.PointTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/PointTest.kt",
        "tests": 54,
        "result": {
          "state": "passed",
          "passed": 54,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 18 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.PointUnaryMinusTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/PointUnaryMinusTest.kt",
        "tests": 18,
        "result": {
          "state": "passed",
          "passed": 18,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 6 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.PointVectorOpsTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/PointVectorOpsTest.kt",
        "tests": 33,
        "result": {
          "state": "passed",
          "passed": 33,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 11 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.RayBoxIntersectionTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/RayBoxIntersectionTest.kt",
        "tests": 33,
        "result": {
          "state": "passed",
          "passed": 33,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 11 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.RayTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/RayTest.kt",
        "tests": 15,
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 5 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.RectangleTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/RectangleTest.kt",
        "tests": 36,
        "result": {
          "state": "passed",
          "passed": 36,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 12 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.SegmentBoxIntersectionTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/SegmentBoxIntersectionTest.kt",
        "tests": 27,
        "result": {
          "state": "passed",
          "passed": 27,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 9 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.SegmentSegmentIntersectionTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/SegmentSegmentIntersectionTest.kt",
        "tests": 33,
        "result": {
          "state": "passed",
          "passed": 33,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 11 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.SegmentTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/SegmentTest.kt",
        "tests": 18,
        "result": {
          "state": "passed",
          "passed": 18,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 6 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesDestructuringTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/TwoDoublesDestructuringTest.kt",
        "tests": 12,
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 4 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesDivAssignTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/TwoDoublesDivAssignTest.kt",
        "tests": 15,
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 5 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesDivideByTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/TwoDoublesDivideByTest.kt",
        "tests": 33,
        "result": {
          "state": "passed",
          "passed": 33,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 11 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesEqualityTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/TwoDoublesEqualityTest.kt",
        "tests": 45,
        "result": {
          "state": "passed",
          "passed": 45,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 15 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesHashCodeTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/TwoDoublesHashCodeTest.kt",
        "tests": 18,
        "result": {
          "state": "passed",
          "passed": 18,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 6 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesSubclassTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/TwoDoublesSubclassTest.kt",
        "tests": 24,
        "result": {
          "state": "passed",
          "passed": 24,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 8 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.TwoDoublesTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/TwoDoublesTest.kt",
        "tests": 21,
        "result": {
          "state": "passed",
          "passed": 21,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 7 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.arithmetic.DimensionsArithmeticTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/arithmetic/DimensionsArithmeticTest.kt",
        "tests": 48,
        "result": {
          "state": "passed",
          "passed": 48,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 16 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.geometry.arithmetic.PointArithmeticTest",
        "testSet": "component",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/component/geometry/arithmetic/PointArithmeticTest.kt",
        "tests": 51,
        "result": {
          "state": "passed",
          "passed": 51,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 17 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.generaltools.CapitalizeEveryWordLocaleTest",
        "testSet": "deterministic",
        "path": "src/jvmTest/kotlin/com/spartanlabs/testing/deterministic/generaltools/CapitalizeEveryWordLocaleTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.generaltools.ColorHexEncodingTest",
        "testSet": "deterministic",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/deterministic/generaltools/ColorHexEncodingTest.kt",
        "tests": 6,
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 2 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.generaltools.ColorTransformRangeTest",
        "testSet": "deterministic",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/deterministic/generaltools/ColorTransformRangeTest.kt",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 1 test on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.geometry.BoxAccessorTableTest",
        "testSet": "deterministic",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/deterministic/geometry/BoxAccessorTableTest.kt",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 3 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.geometry.ComponentEqualityTest",
        "testSet": "deterministic",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/deterministic/geometry/ComponentEqualityTest.kt",
        "tests": 15,
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 5 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.geometry.BoxHandOutTest",
        "testSet": "e2e",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/e2e/geometry/BoxHandOutTest.kt",
        "tests": 12,
        "result": {
          "state": "passed",
          "passed": 12,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 4 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.e2e.geometry.TwoDoublesConsumerJourneyTest",
        "testSet": "e2e",
        "path": "src/commonTest/kotlin/com/spartanlabs/testing/e2e/geometry/TwoDoublesConsumerJourneyTest.kt",
        "tests": 9,
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z",
          "note": "Ran on the JVM, JS and Wasm targets, 3 tests on each."
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.generaltools.EvaluateListLoggingTest",
        "testSet": "integration",
        "path": "src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/EvaluateListLoggingTest.kt",
        "tests": 2,
        "rows": [
          "kotlin-logging-dependency"
        ],
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.generaltools.ReadTest",
        "testSet": "integration",
        "path": "src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/ReadTest.kt",
        "tests": 1,
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.generaltools.UserActionsTest",
        "testSet": "integration",
        "path": "src/jvmTest/kotlin/com/spartanlabs/testing/integration/generaltools/UserActionsTest.kt",
        "tests": 5,
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.geometry.FailureSitesLoggingTest",
        "testSet": "integration",
        "path": "src/jvmTest/kotlin/com/spartanlabs/testing/integration/geometry/FailureSitesLoggingTest.kt",
        "tests": 13,
        "rows": [
          "kotlin-logging-dependency"
        ],
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.geometry.TwoDoublesDivisionLoggingTest",
        "testSet": "integration",
        "path": "src/jvmTest/kotlin/com/spartanlabs/testing/integration/geometry/TwoDoublesDivisionLoggingTest.kt",
        "tests": 7,
        "rows": [
          "kotlin-logging-dependency"
        ],
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.geometry.arithmetic.ArithmeticDivisionLoggingTest",
        "testSet": "integration",
        "path": "src/jvmTest/kotlin/com/spartanlabs/testing/integration/geometry/arithmetic/ArithmeticDivisionLoggingTest.kt",
        "tests": 4,
        "rows": [
          "kotlin-logging-dependency"
        ],
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z"
        }
      },
      {
        "class": "com.spartanlabs.testing.nonfunctional.geometry.TwoDoublesEqualsAllocationTest",
        "testSet": "nonfunctional",
        "path": "src/jvmTest/kotlin/com/spartanlabs/testing/nonfunctional/geometry/TwoDoublesEqualsAllocationTest.kt",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 1,
          "at": "2026-12-04T04:52:25Z"
        }
      }
    ]
  },
  "roadmap": {
    "issue": 7,
    "title": "Make GeneralTools Kotlin Multiplatform (Color and geometry usable from common code)",
    "asOf": "2026-12-04",
    "items": [
      {
        "issue": 26,
        "title": "Depend on kotlin-logging 8.0.7",
        "state": "OPEN"
      },
      {
        "issue": 20,
        "title": "Log through kotlin-logging in the JVM sources as well (MiscJvm.kt, UserActions.kt)",
        "state": "OPEN"
      },
      {
        "issue": 24,
        "title": "Keep dependency and plugin versions in a version catalog",
        "state": "OPEN"
      },
      {
        "issue": 25,
        "title": "Keep the shared build configuration in convention plugins",
        "state": "OPEN"
      },
      {
        "issue": 23,
        "title": "Set the Java floor apart from the toolchain and guard it in check",
        "state": "OPEN"
      },
      {
        "issue": 21,
        "title": "Split the multiplatform build into a core module and a module per device family before 3.0.0 ships",
        "state": "OPEN"
      },
      {
        "issue": 30,
        "title": "Review the seven built units of 3.0.0 against the test sets, their plans and the documentation standard",
        "state": "OPEN"
      },
      {
        "issue": 31,
        "title": "Release GeneralTools 3.0.0",
        "state": "OPEN"
      }
    ]
  },
  "followUps": [],
  "documents": [],
  "notes": {},
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "gradle-build": "../../../dashboards/gradle-build/index.html",
      "failure-and-logging-seam": "../../../dashboards/failure-and-logging-seam/index.html"
    }
  }
}
);
