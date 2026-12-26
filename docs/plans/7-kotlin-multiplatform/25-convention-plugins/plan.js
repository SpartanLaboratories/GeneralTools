/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/GeneralTools",
  "issue": 25,
  "slug": "25-convention-plugins",
  "folder": "docs/plans/7-kotlin-multiplatform/25-convention-plugins",
  "kind": "issue",
  "title": "Convention plugins and Dokka javadoc jars",
  "issueTitle": "Keep the shared build configuration in convention plugins",
  "function": "The organization's multiplatform policy has every multiplatform library keep its shared build configuration in convention plugins, in a `build-logic` build that the repository's settings include ([Multiplatform libraries: Convention plugins](https://github.com/SpartanLaboratories/.github/blob/main/policy/build/multiplatform.md#convention-plugins)). On `feat/issue-7-kotlin-multiplatform` the whole build configuration is in the one `build.gradle.kts`, with nothing a second module could apply; the published javadoc jars are empty, and no repository exists to rehearse a publication against (#25). This unit, the fourth of the remaining Kotlin Multiplatform units, works in two steps. First it adds the included `build-logic` build with the publishing, multiplatform-library and test-set conventions and the shared constants, makes the one module apply them, and moves the group and the version to `gradle.properties`, with no published file changing. Then it ships Dokka's pages as each publication's javadoc jar, generated in Dokka's V2 mode with `failOnWarning`, and defines a file repository the release is rehearsed against. The README's Build & test section says where the shared configuration lives and names the Dokka task, and a CHANGELOG entry records the API reference. What it leaves provable: after the first step every POM and module file is byte-identical, jar and klib hashes included; after the second only the javadoc jars differ, from empty to Dokka pages; the existing KDoc passes `failOnWarning`; and the web test tasks still run 354 tests each, with `-PtestLevel` selecting on every test task.",
  "status": "built",
  "sized": "2026-12-05T14:41:31Z",
  "parent": {
    "issue": 7,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "feat/issue-25-convention-plugins",
  "baseline": {
    "ref": "master",
    "sha": "1f95fd8d72ad155a486f9f5b1ceaf541c913674f",
    "date": "2026-12-05"
  },
  "asBuilt": {
    "sha": "56d93e989e1cd0b931dbcd35798f134d68a198e0",
    "merge": "56d93e989e1cd0b931dbcd35798f134d68a198e0",
    "pr": 39,
    "date": "2026-12-06",
    "at": "2026-12-06T20:19:45Z",
    "commits": [
      {
        "sha": "a1d61ad",
        "at": "2026-12-05T16:56:15Z",
        "step": "research"
      },
      {
        "sha": "af5de61",
        "at": "2026-12-05T17:06:54Z",
        "step": "research"
      },
      {
        "sha": "6997f79",
        "at": "2026-12-05T17:10:03Z",
        "step": "research"
      }
    ],
    "footprint": {
      "computed": {
        "base": "1f95fd8",
        "merge": "56d93e9",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 47,
        "add": 30541,
        "del": 1891,
        "byKind": {
          "tests": {
            "files": 6,
            "add": 543,
            "del": 0
          },
          "build": {
            "files": 13,
            "add": 494,
            "del": 129
          },
          "documents": {
            "files": 9,
            "add": 5395,
            "del": 6
          },
          "boards": {
            "files": 19,
            "add": 24109,
            "del": 1756
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 26,
          "add": 29466,
          "del": 1756,
          "kinds": {
            "documents": 5357,
            "boards": 25865
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 19,
              "add": 29165,
              "del": 1500,
              "kinds": {
                "documents": 5357,
                "boards": 25308
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/7-kotlin-multiplatform/",
                  "files": 16,
                  "add": 28346,
                  "del": 1335,
                  "kinds": {
                    "documents": 5357,
                    "boards": 24324
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/7-kotlin-multiplatform/25-convention-plugins/",
                      "files": 9,
                      "add": 21511,
                      "del": 0,
                      "kinds": {
                        "documents": 5353,
                        "boards": 16158
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/7-kotlin-multiplatform/24-version-catalog/",
                      "files": 3,
                      "add": 2118,
                      "del": 387,
                      "kinds": {
                        "boards": 2505
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 7,
              "add": 301,
              "del": 256,
              "kinds": {
                "boards": 557
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/gradle-build/",
                  "files": 3,
                  "add": 171,
                  "del": 137,
                  "kinds": {
                    "boards": 308
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "build-logic/",
          "files": 15,
          "add": 1006,
          "del": 0,
          "kinds": {
            "tests": 543,
            "build": 463
          },
          "system": null,
          "systems": 2,
          "children": [
            {
              "path": "build-logic/src/",
              "files": 13,
              "add": 938,
              "del": 0,
              "kinds": {
                "tests": 543,
                "build": 395
              },
              "system": null,
              "systems": 2,
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 6,
                  "add": 543,
                  "del": 0,
                  "kinds": {
                    "tests": 543
                  },
                  "system": "build-logic",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 6,
                      "add": 543,
                      "del": 0,
                      "kinds": {
                        "tests": 543
                      },
                      "system": "build-logic"
                    }
                  ]
                },
                {
                  "path": "build-logic/src/main/",
                  "files": 7,
                  "add": 395,
                  "del": 0,
                  "kinds": {
                    "build": 395
                  },
                  "system": null,
                  "systems": 2,
                  "children": [
                    {
                      "path": "build-logic/src/main/kotlin/",
                      "files": 7,
                      "add": 395,
                      "del": 0,
                      "kinds": {
                        "build": 395
                      },
                      "system": null,
                      "systems": 2
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "path": "gradle/",
          "files": 1,
          "add": 16,
          "del": 3,
          "kinds": {
            "build": 19
          },
          "system": "version-catalog"
        }
      ],
      "largest": [
        {
          "path": "docs/plans/7-kotlin-multiplatform/25-convention-plugins/dashboard.html",
          "add": 8905,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/25-convention-plugins/plan.js",
          "add": 3628,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/25-convention-plugins/plan.json",
          "add": 3625,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/25-convention-plugins/plan.md",
          "add": 2616,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/dashboard.html",
          "add": 1571,
          "del": 316,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/plan.js",
          "add": 1571,
          "del": 316,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/plan.json",
          "add": 1571,
          "del": 316,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/25-convention-plugins/superseded/plan-2026-12-06.md",
          "add": 1779,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/24-version-catalog/dashboard.html",
          "add": 706,
          "del": 129,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/24-version-catalog/plan.js",
          "add": 706,
          "del": 129,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/24-version-catalog/plan.json",
          "add": 706,
          "del": 129,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/25-convention-plugins/research/build-logic-tests.md",
          "add": 392,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 273,
          "del": 55,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 273,
          "del": 55,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 273,
          "del": 55,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/gradle-build/index.html",
          "add": 141,
          "del": 115,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/25-convention-plugins/final-implementation.md",
          "add": 243,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/25-convention-plugins/consequences.md",
          "add": 164,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/25-convention-plugins/research/README.md",
          "add": 159,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 80,
          "del": 74,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build.gradle.kts",
          "add": 3,
          "del": 126,
          "bin": false,
          "kind": "build",
          "system": "gradle-build"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/generaltools/build/ParseTestLevelsTest.kt",
          "add": 114,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/RehearsalWiringTest.kt",
          "add": 108,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/SharedRehearsalCleanupTest.kt",
          "add": 104,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic"
        },
        {
          "path": "build-logic/src/main/kotlin/generaltools.kotlin-multiplatform-library.gradle.kts",
          "add": 99,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "target-and-compatibility-configuration"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/generaltools/build/CatalogTest.kt",
          "add": 97,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic"
        },
        {
          "path": "build-logic/src/main/kotlin/generaltools.published-library.gradle.kts",
          "add": 87,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "build-logic"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/TestSetPackagesTest.kt",
          "add": 83,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic"
        },
        {
          "path": "build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/Catalog.kt",
          "add": 61,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "build-logic"
        },
        {
          "path": "build-logic/build.gradle.kts",
          "add": 53,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "build-logic"
        },
        {
          "path": "build-logic/src/main/kotlin/generaltools.test-sets.gradle.kts",
          "add": 44,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "target-and-compatibility-configuration"
        },
        {
          "path": "docs/dashboards/gradle-build/workspace.dsl",
          "add": 26,
          "del": 18,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 22,
          "del": 22,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/TestLevels.kt",
          "add": 41,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "build-logic"
        },
        {
          "path": "docs/dashboards/workspace.dsl",
          "add": 22,
          "del": 17,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/Rehearsal.kt",
          "add": 38,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "build-logic"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/generaltools/build/BuildLogicTestTasksTest.kt",
          "add": 37,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic"
        },
        {
          "path": "README.md",
          "add": 28,
          "del": 6,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/GeneralToolsBuild.kt",
          "add": 25,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "build-logic"
        },
        {
          "path": "gradle/libs.versions.toml",
          "add": 16,
          "del": 3,
          "bin": false,
          "kind": "build",
          "system": "version-catalog"
        },
        {
          "path": "build-logic/settings.gradle.kts",
          "add": 15,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "build-logic"
        },
        {
          "path": "docs/dashboards/state.json",
          "add": 6,
          "del": 6,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "CHANGELOG.md",
          "add": 10,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/gradle-build/state.json",
          "add": 4,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "gradle.properties",
          "add": 8,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "gradle-build"
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/impact.md",
          "add": 4,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "settings.gradle.kts",
          "add": 4,
          "del": 0,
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
      "slug": "build-logic",
      "name": "Build logic",
      "slot": 1,
      "top": "Gradle build",
      "status": "built",
      "board": null
    },
    {
      "slug": "api-reference-jars",
      "name": "API reference jars",
      "slot": 1,
      "top": "Gradle build",
      "status": "built",
      "board": null
    },
    {
      "slug": "publication-proof-and-release-set",
      "name": "Publication proof and release set",
      "slot": 1,
      "top": "Gradle build",
      "status": "built",
      "board": null
    },
    {
      "slug": "gradle-build",
      "name": "Gradle build",
      "slot": 1,
      "top": "Gradle build",
      "status": "built",
      "board": "docs/dashboards/gradle-build/index.html"
    },
    {
      "slug": "target-and-compatibility-configuration",
      "name": "Target and compatibility configuration",
      "slot": 1,
      "top": "Gradle build",
      "status": "built",
      "board": null
    },
    {
      "slug": "version-catalog",
      "name": "Version catalog",
      "slot": 1,
      "top": "Gradle build",
      "status": "built",
      "board": null
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-06T20:20:36Z",
    "updated": "2026-12-06T20:20:36Z",
    "detail": "Landed in PR #39.",
    "steps": [
      "sizing",
      "interview",
      "research",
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
    "plan": {
      "state": "re-pass",
      "from": "qa",
      "pass": 1,
      "since": "2026-12-06T17:26:17Z"
    },
    "stages": [
      {
        "id": "conventions",
        "name": "The conventions",
        "state": "done",
        "rows": [
          "build-logic-build",
          "publishing-convention",
          "multiplatform-library-convention",
          "test-set-convention",
          "catalog-in-conventions",
          "group-and-version",
          "readme-build-test",
          "changelog"
        ],
        "brief": "The shared build configuration lives in convention plugins in an included build, and the library applies them",
        "kind": "work",
        "steps": [
          {
            "id": "before-state",
            "name": "Take the before-state",
            "state": "done",
            "finished": "2026-12-06T16:56:19Z"
          },
          {
            "id": "catalog",
            "name": "Add the JUnit entries and the catalog's header",
            "state": "done",
            "finished": "2026-12-06T16:56:37Z"
          },
          {
            "id": "build-logic",
            "name": "Add the included build, its constants, helper, parser and tests",
            "state": "done",
            "finished": "2026-12-06T16:57:10Z"
          },
          {
            "id": "plugins",
            "name": "Write the three conventions",
            "state": "done",
            "finished": "2026-12-06T16:57:40Z"
          },
          {
            "id": "module",
            "name": "Move the module onto them",
            "state": "done",
            "finished": "2026-12-06T16:58:19Z"
          },
          {
            "id": "documents",
            "name": "Update the README and the CHANGELOG",
            "state": "done",
            "finished": "2026-12-06T16:58:47Z"
          }
        ],
        "started": "2026-12-06T16:54:57Z",
        "finished": "2026-12-06T16:58:52Z",
        "report": "The before-state is taken (the literal scan shows the project version and the toolchain resolver's; build-logic does not exist yet; the failure text, the resolved graph and the eight publication files are saved). The catalog gains the JUnit entries and its header names its three readers. The included build build-logic holds GeneralToolsBuild (the Java floor), the catalog helper, parseTestLevels and its deterministic-set test class, and the three conventions generaltools.published-library, generaltools.kotlin-multiplatform-library and generaltools.test-sets. The module script applies the multiplatform convention and keeps only its own dependencies, coordinates and POM name and description; the group and the version are in gradle.properties; settings.gradle.kts includes build-logic. The README and the CHANGELOG are updated. The build configures. No deviation from the plan."
      },
      {
        "id": "conventions-check",
        "name": "Conventions proof",
        "state": "done",
        "rows": [
          "publication-comparison"
        ],
        "brief": "The published files, the resolved dependencies and the API dumps are unchanged, and the tests and the test-set selection behave as before",
        "kind": "check",
        "steps": [
          {
            "id": "literals",
            "name": "Scan for version literals",
            "state": "done",
            "finished": "2026-12-06T16:59:04Z"
          },
          {
            "id": "parser-tests",
            "name": "Run the parser tests and probe them",
            "state": "done",
            "finished": "2026-12-06T16:59:28Z"
          },
          {
            "id": "dependency-graph",
            "name": "Compare the resolved graph",
            "state": "done",
            "finished": "2026-12-06T16:59:38Z"
          },
          {
            "id": "published-files",
            "name": "Compare the generated publication files",
            "state": "done",
            "finished": "2026-12-06T16:59:56Z"
          },
          {
            "id": "api-dumps",
            "name": "Check the API dumps",
            "state": "done",
            "finished": "2026-12-06T17:00:07Z"
          },
          {
            "id": "full-build",
            "name": "Run the build and count the tests",
            "state": "done",
            "finished": "2026-12-06T17:00:26Z"
          },
          {
            "id": "selection",
            "name": "Select test sets",
            "state": "done",
            "finished": "2026-12-06T17:00:39Z"
          },
          {
            "id": "unknown-set",
            "name": "Check the failure text",
            "state": "done",
            "finished": "2026-12-06T17:00:49Z"
          },
          {
            "id": "task-graph",
            "name": "Read the task graph",
            "state": "done",
            "finished": "2026-12-06T17:01:02Z"
          },
          {
            "id": "wiring-probe",
            "name": "Probe the check wiring",
            "state": "done",
            "finished": "2026-12-06T17:01:15Z"
          },
          {
            "id": "configuration-cache",
            "name": "Store and reuse the cache",
            "state": "done",
            "finished": "2026-12-06T17:01:28Z"
          },
          {
            "id": "change-set",
            "name": "Read the change set",
            "state": "done",
            "finished": "2026-12-06T17:01:42Z"
          }
        ],
        "started": "2026-12-06T16:58:52Z",
        "finished": "2026-12-06T17:01:48Z",
        "report": "Passed. The literal scan prints one line, the toolchain resolver's version in settings.gradle.kts. The deterministic-set parser tests run 8 with 0 failures; with .distinct() removed, the three tests that depend on it fail, and the restored parser passes 8 of 8 again. The resolved dependency graph (986 lines) and the eight generated POM and module files of the four publications are byte-identical to the baseline's. checkKotlinAbi passes and api/ and kotlin-js-store/ are unchanged. build succeeds, runs build-logic's tests, and runs 406 JVM, 354 JS and 354 Wasm tests; -PtestLevel=deterministic,e2e prints its selection line once and runs 19, 18 and 18. An unknown set fails with the same text as before. The dry run reaches build-logic's tests with no -PtestLevel and with deterministic, and not with component; a failing parser test fails check. The configuration cache is stored and then reused with no problem reported. The change set is the six edited build and document files and the nine new build-logic files, beside the planning and generated board files; build.gradle.kts is 31 lines.",
        "result": "passed"
      },
      {
        "id": "api-reference",
        "name": "The API reference",
        "state": "done",
        "rows": [
          "build-logic-build",
          "catalog-in-conventions",
          "javadoc-jars",
          "rehearsal-repository",
          "readme-build-test",
          "changelog"
        ],
        "brief": "Each component's javadoc jar holds Dokka's output and a rehearsal repository can hold the signed set",
        "kind": "work",
        "steps": [
          {
            "id": "dokka-wiring",
            "name": "Add Dokka and its mode",
            "state": "done",
            "finished": "2026-12-06T17:05:25Z"
          },
          {
            "id": "dokka-run",
            "name": "Run Dokka under failOnWarning",
            "state": "done",
            "finished": "2026-12-06T17:06:22Z"
          },
          {
            "id": "kdoc-corrections",
            "name": "Correct the KDoc Dokka reports, if any",
            "state": "done",
            "finished": "2026-12-06T17:06:27Z"
          },
          {
            "id": "before-state",
            "name": "Take the before-state",
            "state": "done",
            "finished": "2026-12-06T17:06:52Z"
          },
          {
            "id": "javadoc-jars",
            "name": "Switch the javadoc jars to Dokka",
            "state": "done",
            "finished": "2026-12-06T17:06:59Z"
          },
          {
            "id": "rehearsal",
            "name": "Define the rehearsal repository",
            "state": "done",
            "finished": "2026-12-06T17:07:34Z"
          },
          {
            "id": "documents",
            "name": "Update the README and the CHANGELOG",
            "state": "done",
            "finished": "2026-12-06T17:07:46Z"
          }
        ],
        "started": "2026-12-06T17:01:48Z",
        "finished": "2026-12-06T17:07:50Z",
        "report": "The catalog gains the dokka version and plugin alias, gradle.properties sets Dokka's V2 mode, build-logic puts the Dokka plugin on the conventions' classpath, and the publishing convention applies Dokka with failOnWarning on every Dokka publication. Dokka's first run passed with no warning and wrote build/dokka/html (185 pages), so no KDoc needed correcting. The before-state, taken with Dokka applied and the javadoc jars still empty, shows the eight publication files unchanged from step 1. The multiplatform convention then names Dokka's publication task as the javadoc jar, the publishing convention defines the signed rehearsal repository under build/rehearsal-repo with one shared cleanup task ahead of every publish to it, and the README and the CHANGELOG are updated. No deviation from the plan."
      },
      {
        "id": "api-reference-check",
        "name": "API reference proof",
        "state": "done",
        "rows": [
          "publication-comparison",
          "javadoc-jars",
          "rehearsal-repository"
        ],
        "brief": "Only the javadoc jars change, they hold Dokka's pages, and the rehearsal repository holds the signed components",
        "kind": "check",
        "steps": [
          {
            "id": "warning-probe",
            "name": "Probe failOnWarning",
            "state": "done",
            "finished": "2026-12-06T17:08:32Z"
          },
          {
            "id": "published-files",
            "name": "Compare the generated publication files",
            "state": "done",
            "finished": "2026-12-06T17:08:44Z"
          },
          {
            "id": "dependency-graph",
            "name": "Compare the resolved graph",
            "state": "done",
            "finished": "2026-12-06T17:08:55Z"
          },
          {
            "id": "api-dumps",
            "name": "Check the API dumps",
            "state": "done",
            "finished": "2026-12-06T17:09:02Z"
          },
          {
            "id": "rehearsal-dry-run",
            "name": "Read the rehearsal task graph",
            "state": "done",
            "finished": "2026-12-06T17:09:24Z"
          },
          {
            "id": "rehearsal",
            "name": "Publish to the rehearsal repository and read it",
            "state": "done",
            "finished": "2026-12-06T17:09:58Z"
          },
          {
            "id": "javadoc-jars",
            "name": "Read the javadoc jars",
            "state": "done",
            "finished": "2026-12-06T17:10:18Z"
          },
          {
            "id": "cleanup",
            "name": "Check that the repository is emptied",
            "state": "done",
            "finished": "2026-12-06T17:10:26Z"
          },
          {
            "id": "full-build",
            "name": "Run the build",
            "state": "done",
            "finished": "2026-12-06T17:10:49Z"
          },
          {
            "id": "change-set",
            "name": "Read the change set",
            "state": "done",
            "finished": "2026-12-06T17:11:01Z"
          }
        ],
        "started": "2026-12-06T17:07:50Z",
        "finished": "2026-12-06T17:11:05Z",
        "report": "Passed. A throwaway KDoc link to a missing type fails dokkaGeneratePublicationHtml (warningCount=2, both naming the link), and it passes again once the file is removed. The eight generated POM and module files are byte-identical to the before-state taken with Dokka applied and the jars still empty. The resolved graph is unchanged by the switch, and against step 1 it only adds Dokka's 12 configurations. checkKotlinAbi passes and api/ and kotlin-js-store/ are unchanged. The rehearsal's dry run has no MavenCentral task, four publish-to-rehearsal tasks and the cleanup ahead of them all. The signed rehearsal writes exactly GeneralTools, GeneralTools-jvm, GeneralTools-js and GeneralTools-wasm-js, each with its POM, module file, main artifact, sources and javadoc jars, every file signed, and each POM and module file identical to the generated one. The four javadoc jars hold one identical listing of 185 pages, with the index, the three package pages and the pages of Color, Point, Rectangle, TwoDoubles and AxisAlignedBox; the empty jars held none. A second rehearsal empties the repository (a planted file is gone) and writes the four components again. build succeeds with 406 JVM, 354 JS and 354 Wasm tests, runs build-logic's tests, and runs no Dokka task. The change set is the eight edited files and the new Rehearsal.kt beside the planning and generated board files.",
        "result": "passed"
      },
      {
        "id": "build-tests",
        "name": "The build's own tests",
        "state": "done",
        "rows": [
          "test-set-convention",
          "catalog-in-conventions",
          "rehearsal-repository",
          "build-logic-build",
          "readme-build-test",
          "changelog"
        ],
        "brief": "Each test set of the build's own tests has a task of its own that check runs when the set is selected, and the catalog helper, the rehearsal helpers and the rehearsal wiring have tests",
        "steps": [
          {
            "id": "before-state",
            "name": "Read the tasks check runs today",
            "state": "done",
            "finished": "2026-12-06T18:28:08Z"
          },
          {
            "id": "mockk",
            "name": "Add MockK to the catalog and the tests",
            "state": "done",
            "finished": "2026-12-06T18:28:27Z"
          },
          {
            "id": "set-tasks",
            "name": "Register a test task for each set",
            "state": "done",
            "finished": "2026-12-06T18:28:39Z"
          },
          {
            "id": "binding",
            "name": "Make check run the selected sets' tasks",
            "state": "done",
            "finished": "2026-12-06T18:29:08Z"
          },
          {
            "id": "catalog-tests",
            "name": "Test the catalog helper",
            "state": "done",
            "finished": "2026-12-06T18:29:29Z"
          },
          {
            "id": "rehearsal-tests",
            "name": "Test the rehearsal helpers and wiring",
            "state": "done",
            "finished": "2026-12-06T18:30:02Z"
          },
          {
            "id": "documents",
            "name": "Update the README and the CHANGELOG",
            "state": "done",
            "finished": "2026-12-06T18:30:12Z"
          }
        ],
        "finished": "2026-12-06T18:30:23Z",
        "report": "Before the change, check ran build-logic's test task with no -PtestLevel and with deterministic, and none of build-logic's tests with component. The catalog gains MockK, a test dependency of build-logic alone. build-logic's build script registers a test task for each of the seven sets, componentTest to uatTest, each filtered to its own package and passing when the set is empty. buildLogicTestTasks maps a selection to those tasks (test when none is selected), and the test-set convention makes check depend on each in place of the one dependency on test. New tests: CatalogTest (component set, 6, on MockK mocks), SharedRehearsalCleanupTest (integration set, 4) and RehearsalWiringTest (integration set, 3, both on ProjectBuilder projects), and BuildLogicTestTasksTest (deterministic set, 3); ParseTestLevelsTest keeps its 10. Each set's tests pass by their own task. The README and the CHANGELOG are updated. The as-built record notes one deviation from the plan, the parser test class's ten tests in place of eight."
      },
      {
        "id": "build-tests-check",
        "name": "Build tests proof",
        "state": "done",
        "rows": [
          "publication-comparison",
          "test-set-convention"
        ],
        "brief": "Each set's task runs its own tests, each new test fails when the code it covers breaks, check runs exactly the selected sets, and the build still passes",
        "steps": [
          {
            "id": "set-runs",
            "name": "Run each set's tests and count them",
            "state": "done",
            "finished": "2026-12-06T18:30:48Z"
          },
          {
            "id": "probes",
            "name": "Break each tested helper and read the failure",
            "state": "done",
            "finished": "2026-12-06T18:31:35Z"
          },
          {
            "id": "selection",
            "name": "Read the tasks check runs for each selection",
            "state": "done",
            "finished": "2026-12-06T18:31:58Z"
          },
          {
            "id": "binding-probe",
            "name": "Fail one set's test under two selections",
            "state": "done",
            "finished": "2026-12-06T18:32:17Z"
          },
          {
            "id": "configuration-cache",
            "name": "Store and reuse the cache",
            "state": "done",
            "finished": "2026-12-06T18:32:46Z"
          },
          {
            "id": "full-build",
            "name": "Run the build and count the tests",
            "state": "done",
            "finished": "2026-12-06T18:33:18Z"
          },
          {
            "id": "change-set",
            "name": "Read the change set",
            "state": "done",
            "finished": "2026-12-06T18:33:30Z"
          }
        ],
        "started": "2026-12-06T18:30:23Z",
        "finished": "2026-12-06T18:33:35Z",
        "report": "Passed. Each set's task runs its own tests: test 26, componentTest 6 (CatalogTest), integrationTest 7 (RehearsalWiringTest, SharedRehearsalCleanupTest), deterministicTest 13 (BuildLogicTestTasksTest, ParseTestLevelsTest), and gatingTest passes with none. Breaking the catalog's miss message fails the 2 missing-entry tests of 6; removing the cleanup's reuse branch fails 4 of 7 integration tests; changing the suffix the wiring picks tasks by fails 1 of 7; each break was reverted and the 26 tests pass again. check runs build-logic's test with no -PtestLevel, and exactly componentTest, integrationTest, deterministicTest, componentTest then integrationTest, or gatingTest for those selections. With a component test broken, check fails on componentTest under the component selection and succeeds under the deterministic one. The configuration cache stores and then reuses the component selection's check with no problem reported. build succeeds with 406 JVM, 354 JS and 354 Wasm tests and build-logic's 26, through its test task alone. The change set is the plan's list."
      }
    ],
    "remediation": {
      "pass": 2,
      "route": "on-the-spot",
      "steps": [
        {
          "name": "Test the rehearsal helpers on the root project, pin every test class to its set's package, and keep the set names in one list",
          "state": "done",
          "started": "2026-12-06T18:52:17Z",
          "finished": "2026-12-06T19:02:33Z",
          "report": "The rehearsal tests now cover the root project, as the build applies the convention there. A new test checks that every test class of the build's own tests sits in one test set's package, and it fails when a class is placed under a wrongly cased set. The seven set names are kept in one list that the convention and the tests read. The plan now names the pre-commit check, records the configuration cache on the cleanup and Dokka tasks, and lists the test-set selection among its manual proofs. 29 tests pass (6 component, 10 integration, 13 deterministic), and the full build passes."
        },
        {
          "name": "Name the pre-commit check in the test plan, record the configuration cache on the API-reference tasks, and list the test-set selection among the manual proofs",
          "state": "done",
          "started": "2026-12-06T18:52:17Z",
          "finished": "2026-12-06T19:02:33Z",
          "report": "The rehearsal tests now cover the root project, as the build applies the convention there. A new test checks that every test class of the build's own tests sits in one test set's package, and it fails when a class is placed under a wrongly cased set. The seven set names are kept in one list that the convention and the tests read. The plan now names the pre-commit check, records the configuration cache on the cleanup and Dokka tasks, and lists the test-set selection among its manual proofs. 29 tests pass (6 component, 10 integration, 13 deterministic), and the full build passes."
        }
      ]
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-06T20:20:36Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-05T14:41:31Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-05T14:41:31Z",
          "ended": "2026-12-05T14:59:44Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "sized",
            "at": "2026-12-05T14:41:31Z"
          },
          "detail": "Move the build configuration the modules will share into convention plugins in an included build-logic build, with the group and version in gradle.properties, then ship Dokka pages as the javadoc jars and define a file repository for rehearsing the release.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-05T14:41:31Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "current",
                "started": "2026-12-05T14:41:31Z"
              },
              {
                "id": "write",
                "state": "todo"
              },
              {
                "id": "check",
                "state": "todo"
              },
              {
                "id": "consequences",
                "state": "todo"
              },
              {
                "id": "report",
                "state": "todo"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "Once the -PtestLevel parser is a plain function in build-logic, does it get tests of its own, and does ./gradlew build run them?",
              "options": [
                "No tests: the parser is proven only by one-off -PtestLevel runs.",
                "A test class in the deterministic set, run by hand with ./gradlew :build-logic:test; ./gradlew build and CI stay as they are.",
                "The same test class, and the module's check depends on build-logic's test, so ./gradlew build and CI run it."
              ],
              "answer": null,
              "asked": "2026-12-05T14:59:44Z",
              "answered": "2026-12-05T16:51:36Z"
            },
            {
              "text": "What does the rehearsal file repository hold between runs?",
              "options": [
                "It accumulates, reset only by ./gradlew clean, so the documented rehearsal command starts with clean.",
                "The build empties it at the start of every invocation that publishes to it.",
                "It keeps each version side by side."
              ],
              "answer": null,
              "asked": "2026-12-05T14:59:44Z",
              "answered": "2026-12-05T16:51:36Z"
            }
          ]
        },
        {
          "since": "2026-12-05T16:51:36Z",
          "ended": "2026-12-05T16:54:02Z",
          "endedBy": "research-planning",
          "to": "research",
          "event": {
            "name": "resumed",
            "at": "2026-12-05T16:51:36Z"
          },
          "detail": "The maintainer answered: the test-set parser gets a deterministic test in build-logic that the module's check runs, so ./gradlew build and CI run it; and the build empties the rehearsal repository at the start of every invocation that publishes to it.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-05T14:41:31Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "current",
                "started": "2026-12-05T14:41:31Z"
              },
              {
                "id": "write",
                "state": "todo"
              },
              {
                "id": "check",
                "state": "todo"
              },
              {
                "id": "consequences",
                "state": "todo"
              },
              {
                "id": "report",
                "state": "todo"
              }
            ]
          }
        },
        {
          "since": "2026-12-05T17:09:18Z",
          "ended": "2026-12-05T17:18:11Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-05T17:11:22Z"
          },
          "detail": "The unit's slice holds against the build as the version catalog left it: the cited blocks of build.gradle.kts moved by a line at most, the catalog names its plugin aliases kotlin-multiplatform and vanniktech-maven-publish, the release-set members wait for the module split, and the README's release step that sets the version in build.gradle.kts becomes this unit's to correct.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-05T14:41:31Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-05T14:41:31Z",
                "finished": "2026-12-05T17:11:22Z",
                "report": "The unit's slice holds against the build as the version catalog left it: the cited blocks of build.gradle.kts moved by a line at most, the catalog names its plugin aliases kotlin-multiplatform and vanniktech-maven-publish, the release-set members wait for the module split, and the README's release step that sets the version in build.gradle.kts becomes this unit's to correct."
              },
              {
                "id": "write",
                "state": "current",
                "started": "2026-12-05T17:11:22Z"
              },
              {
                "id": "check",
                "state": "todo"
              },
              {
                "id": "consequences",
                "state": "todo"
              },
              {
                "id": "report",
                "state": "todo"
              }
            ]
          },
          "held": true
        },
        {
          "since": "2026-12-06T15:47:51Z",
          "ended": "2026-12-06T16:53:49Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-06T16:51:21Z"
          },
          "detail": "The consequences record lists the four javadoc jars as the only published files that change, what the maintainer now runs to build, test and rehearse a release, the adoption verdicts carried out, and the one shared rehearsal cleanup task that the module split keeps for all three modules.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-05T14:41:31Z",
            "stages": [
              {
                "id": "re-pass",
                "state": "done",
                "started": "2026-12-05T14:41:31Z",
                "finished": "2026-12-05T17:11:22Z",
                "report": "The unit's slice holds against the build as the version catalog left it: the cited blocks of build.gradle.kts moved by a line at most, the catalog names its plugin aliases kotlin-multiplatform and vanniktech-maven-publish, the release-set members wait for the module split, and the README's release step that sets the version in build.gradle.kts becomes this unit's to correct."
              },
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-05T17:11:22Z",
                "finished": "2026-12-06T16:25:11Z",
                "report": "The draft moves the shared build configuration into three conventions in an included build, with the test-level parser's deterministic tests wired into check, then makes each javadoc jar its Dokka output and adds a signed rehearsal repository, each step proved by an unchanged publication comparison."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-06T16:25:11Z",
                "finished": "2026-12-06T16:43:49Z",
                "report": "The check found the rehearsal wiring reading each publish task's repository before the publishing plugin sets it, so the plan now selects those tasks by name, and it also corrected the Dokka probe's source path, the order of both proof stages, when each step is committed and the interfaces with the module split, after which the plan was accepted.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-06T16:43:49Z",
                "finished": "2026-12-06T16:51:21Z",
                "report": "The consequences record lists the four javadoc jars as the only published files that change, what the maintainer now runs to build, test and rehearse a release, the adoption verdicts carried out, and the one shared rehearsal cleanup task that the module split keeps for all three modules."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-06T16:51:21Z",
                "finished": "2026-12-06T16:53:49Z",
                "report": "The plan moves the shared build configuration into three convention plugins in an included build-logic build, with the test-set parser's tests run by check, then fills the javadoc jars with Dokka's pages and defines a signed rehearsal repository that the build empties first, proving each step by comparing the published files with the step before."
              }
            ]
          }
        }
      ],
      "research": [
        {
          "since": "2026-12-05T16:54:02Z",
          "ended": "2026-12-05T17:09:18Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "verification-started",
            "at": "2026-12-05T17:06:37Z"
          },
          "detail": "Research: verifying 1 finding.",
          "research": {
            "phase": "complete",
            "drafted": 0,
            "since": {
              "planning": "2026-12-05T16:54:02Z",
              "research": "2026-12-05T16:55:38Z",
              "verification": "2026-12-05T17:06:37Z",
              "complete": "2026-12-05T17:09:18Z"
            }
          },
          "questions": [
            {
              "question": "build-logic-tests",
              "rows": [
                "test-set-convention",
                "build-logic-build"
              ],
              "findings": "research/build-logic-tests.md",
              "state": "complete",
              "started": "2026-12-05T16:55:38Z",
              "returned": "2026-12-05T17:05:46Z"
            }
          ]
        }
      ],
      "branch": [
        {
          "since": "2026-12-06T16:53:49Z",
          "ended": "2026-12-06T16:54:57Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-06T16:53:49Z"
          },
          "detail": "The plan moves the shared build configuration into three convention plugins in an included build-logic build, with the test-set parser's tests run by check, then fills the javadoc jars with Dokka's pages and defines a signed rehearsal repository that the build empties first, proving each step by comparing the published files with the step before.",
          "branch": "feat/issue-25-convention-plugins"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-06T16:54:57Z",
          "ended": "2026-12-06T17:11:55Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-06T17:11:05Z",
            "note": "api-reference-check reported done; Quality Review next"
          },
          "detail": "Passed. A throwaway KDoc link to a missing type fails dokkaGeneratePublicationHtml (warningCount=2, both naming the link), and it passes again once the file is removed. The eight generated POM and module files are byte-identical to the before-state taken with Dokka applied and the jars still empty. The resolved graph is unchanged by the switch, and against step 1 it only adds Dokka's 12 configurations. checkKotlinAbi passes and api/ and kotlin-js-store/ are unchanged. The rehearsal's dry run has no MavenCentral task, four publish-to-rehearsal tasks and the cleanup ahead of them all. The signed rehearsal writes exactly GeneralTools, GeneralTools-jvm, GeneralTools-js and GeneralTools-wasm-js, each with its POM, module file, main artifact, sources and javadoc jars, every file signed, and each POM and module file identical to the generated one. The four javadoc jars hold one identical listing of 185 pages, with the index, the three package pages and the pages of Color, Point, Rectangle, TwoDoubles and AxisAlignedBox; the empty jars held none. A second rehearsal empties the repository (a planted file is gone) and writes the four components again. build succeeds with 406 JVM, 354 JS and 354 Wasm tests, runs build-logic's tests, and runs no Dokka task. The change set is the eight edited files and the new Rehearsal.kt beside the planning and generated board files.",
          "stages": [
            {
              "id": "conventions",
              "name": "The conventions",
              "state": "done",
              "rows": [
                "build-logic-build",
                "publishing-convention",
                "multiplatform-library-convention",
                "test-set-convention",
                "catalog-in-conventions",
                "group-and-version",
                "readme-build-test",
                "changelog"
              ],
              "brief": "The shared build configuration lives in convention plugins in an included build, and the library applies them",
              "kind": "work",
              "steps": [
                {
                  "id": "before-state",
                  "name": "Take the before-state",
                  "state": "done",
                  "finished": "2026-12-06T16:56:19Z"
                },
                {
                  "id": "catalog",
                  "name": "Add the JUnit entries and the catalog's header",
                  "state": "done",
                  "finished": "2026-12-06T16:56:37Z"
                },
                {
                  "id": "build-logic",
                  "name": "Add the included build, its constants, helper, parser and tests",
                  "state": "done",
                  "finished": "2026-12-06T16:57:10Z"
                },
                {
                  "id": "plugins",
                  "name": "Write the three conventions",
                  "state": "done",
                  "finished": "2026-12-06T16:57:40Z"
                },
                {
                  "id": "module",
                  "name": "Move the module onto them",
                  "state": "done",
                  "finished": "2026-12-06T16:58:19Z"
                },
                {
                  "id": "documents",
                  "name": "Update the README and the CHANGELOG",
                  "state": "done",
                  "finished": "2026-12-06T16:58:47Z"
                }
              ],
              "started": "2026-12-06T16:54:57Z",
              "finished": "2026-12-06T16:58:52Z",
              "report": "The before-state is taken (the literal scan shows the project version and the toolchain resolver's; build-logic does not exist yet; the failure text, the resolved graph and the eight publication files are saved). The catalog gains the JUnit entries and its header names its three readers. The included build build-logic holds GeneralToolsBuild (the Java floor), the catalog helper, parseTestLevels and its deterministic-set test class, and the three conventions generaltools.published-library, generaltools.kotlin-multiplatform-library and generaltools.test-sets. The module script applies the multiplatform convention and keeps only its own dependencies, coordinates and POM name and description; the group and the version are in gradle.properties; settings.gradle.kts includes build-logic. The README and the CHANGELOG are updated. The build configures. No deviation from the plan."
            },
            {
              "id": "conventions-check",
              "name": "Conventions proof",
              "state": "done",
              "rows": [
                "publication-comparison"
              ],
              "brief": "The published files, the resolved dependencies and the API dumps are unchanged, and the tests and the test-set selection behave as before",
              "kind": "check",
              "steps": [
                {
                  "id": "literals",
                  "name": "Scan for version literals",
                  "state": "done",
                  "finished": "2026-12-06T16:59:04Z"
                },
                {
                  "id": "parser-tests",
                  "name": "Run the parser tests and probe them",
                  "state": "done",
                  "finished": "2026-12-06T16:59:28Z"
                },
                {
                  "id": "dependency-graph",
                  "name": "Compare the resolved graph",
                  "state": "done",
                  "finished": "2026-12-06T16:59:38Z"
                },
                {
                  "id": "published-files",
                  "name": "Compare the generated publication files",
                  "state": "done",
                  "finished": "2026-12-06T16:59:56Z"
                },
                {
                  "id": "api-dumps",
                  "name": "Check the API dumps",
                  "state": "done",
                  "finished": "2026-12-06T17:00:07Z"
                },
                {
                  "id": "full-build",
                  "name": "Run the build and count the tests",
                  "state": "done",
                  "finished": "2026-12-06T17:00:26Z"
                },
                {
                  "id": "selection",
                  "name": "Select test sets",
                  "state": "done",
                  "finished": "2026-12-06T17:00:39Z"
                },
                {
                  "id": "unknown-set",
                  "name": "Check the failure text",
                  "state": "done",
                  "finished": "2026-12-06T17:00:49Z"
                },
                {
                  "id": "task-graph",
                  "name": "Read the task graph",
                  "state": "done",
                  "finished": "2026-12-06T17:01:02Z"
                },
                {
                  "id": "wiring-probe",
                  "name": "Probe the check wiring",
                  "state": "done",
                  "finished": "2026-12-06T17:01:15Z"
                },
                {
                  "id": "configuration-cache",
                  "name": "Store and reuse the cache",
                  "state": "done",
                  "finished": "2026-12-06T17:01:28Z"
                },
                {
                  "id": "change-set",
                  "name": "Read the change set",
                  "state": "done",
                  "finished": "2026-12-06T17:01:42Z"
                }
              ],
              "started": "2026-12-06T16:58:52Z",
              "finished": "2026-12-06T17:01:48Z",
              "report": "Passed. The literal scan prints one line, the toolchain resolver's version in settings.gradle.kts. The deterministic-set parser tests run 8 with 0 failures; with .distinct() removed, the three tests that depend on it fail, and the restored parser passes 8 of 8 again. The resolved dependency graph (986 lines) and the eight generated POM and module files of the four publications are byte-identical to the baseline's. checkKotlinAbi passes and api/ and kotlin-js-store/ are unchanged. build succeeds, runs build-logic's tests, and runs 406 JVM, 354 JS and 354 Wasm tests; -PtestLevel=deterministic,e2e prints its selection line once and runs 19, 18 and 18. An unknown set fails with the same text as before. The dry run reaches build-logic's tests with no -PtestLevel and with deterministic, and not with component; a failing parser test fails check. The configuration cache is stored and then reused with no problem reported. The change set is the six edited build and document files and the nine new build-logic files, beside the planning and generated board files; build.gradle.kts is 31 lines.",
              "result": "passed"
            },
            {
              "id": "api-reference",
              "name": "The API reference",
              "state": "done",
              "rows": [
                "build-logic-build",
                "catalog-in-conventions",
                "javadoc-jars",
                "rehearsal-repository",
                "readme-build-test",
                "changelog"
              ],
              "brief": "Each component's javadoc jar holds Dokka's output and a rehearsal repository can hold the signed set",
              "kind": "work",
              "steps": [
                {
                  "id": "dokka-wiring",
                  "name": "Add Dokka and its mode",
                  "state": "done",
                  "finished": "2026-12-06T17:05:25Z"
                },
                {
                  "id": "dokka-run",
                  "name": "Run Dokka under failOnWarning",
                  "state": "done",
                  "finished": "2026-12-06T17:06:22Z"
                },
                {
                  "id": "kdoc-corrections",
                  "name": "Correct the KDoc Dokka reports, if any",
                  "state": "done",
                  "finished": "2026-12-06T17:06:27Z"
                },
                {
                  "id": "before-state",
                  "name": "Take the before-state",
                  "state": "done",
                  "finished": "2026-12-06T17:06:52Z"
                },
                {
                  "id": "javadoc-jars",
                  "name": "Switch the javadoc jars to Dokka",
                  "state": "done",
                  "finished": "2026-12-06T17:06:59Z"
                },
                {
                  "id": "rehearsal",
                  "name": "Define the rehearsal repository",
                  "state": "done",
                  "finished": "2026-12-06T17:07:34Z"
                },
                {
                  "id": "documents",
                  "name": "Update the README and the CHANGELOG",
                  "state": "done",
                  "finished": "2026-12-06T17:07:46Z"
                }
              ],
              "started": "2026-12-06T17:01:48Z",
              "finished": "2026-12-06T17:07:50Z",
              "report": "The catalog gains the dokka version and plugin alias, gradle.properties sets Dokka's V2 mode, build-logic puts the Dokka plugin on the conventions' classpath, and the publishing convention applies Dokka with failOnWarning on every Dokka publication. Dokka's first run passed with no warning and wrote build/dokka/html (185 pages), so no KDoc needed correcting. The before-state, taken with Dokka applied and the javadoc jars still empty, shows the eight publication files unchanged from step 1. The multiplatform convention then names Dokka's publication task as the javadoc jar, the publishing convention defines the signed rehearsal repository under build/rehearsal-repo with one shared cleanup task ahead of every publish to it, and the README and the CHANGELOG are updated. No deviation from the plan."
            },
            {
              "id": "api-reference-check",
              "name": "API reference proof",
              "state": "done",
              "rows": [
                "publication-comparison",
                "javadoc-jars",
                "rehearsal-repository"
              ],
              "brief": "Only the javadoc jars change, they hold Dokka's pages, and the rehearsal repository holds the signed components",
              "kind": "check",
              "steps": [
                {
                  "id": "warning-probe",
                  "name": "Probe failOnWarning",
                  "state": "done",
                  "finished": "2026-12-06T17:08:32Z"
                },
                {
                  "id": "published-files",
                  "name": "Compare the generated publication files",
                  "state": "done",
                  "finished": "2026-12-06T17:08:44Z"
                },
                {
                  "id": "dependency-graph",
                  "name": "Compare the resolved graph",
                  "state": "done",
                  "finished": "2026-12-06T17:08:55Z"
                },
                {
                  "id": "api-dumps",
                  "name": "Check the API dumps",
                  "state": "done",
                  "finished": "2026-12-06T17:09:02Z"
                },
                {
                  "id": "rehearsal-dry-run",
                  "name": "Read the rehearsal task graph",
                  "state": "done",
                  "finished": "2026-12-06T17:09:24Z"
                },
                {
                  "id": "rehearsal",
                  "name": "Publish to the rehearsal repository and read it",
                  "state": "done",
                  "finished": "2026-12-06T17:09:58Z"
                },
                {
                  "id": "javadoc-jars",
                  "name": "Read the javadoc jars",
                  "state": "done",
                  "finished": "2026-12-06T17:10:18Z"
                },
                {
                  "id": "cleanup",
                  "name": "Check that the repository is emptied",
                  "state": "done",
                  "finished": "2026-12-06T17:10:26Z"
                },
                {
                  "id": "full-build",
                  "name": "Run the build",
                  "state": "done",
                  "finished": "2026-12-06T17:10:49Z"
                },
                {
                  "id": "change-set",
                  "name": "Read the change set",
                  "state": "done",
                  "finished": "2026-12-06T17:11:01Z"
                }
              ],
              "started": "2026-12-06T17:07:50Z",
              "finished": "2026-12-06T17:11:05Z",
              "report": "Passed. A throwaway KDoc link to a missing type fails dokkaGeneratePublicationHtml (warningCount=2, both naming the link), and it passes again once the file is removed. The eight generated POM and module files are byte-identical to the before-state taken with Dokka applied and the jars still empty. The resolved graph is unchanged by the switch, and against step 1 it only adds Dokka's 12 configurations. checkKotlinAbi passes and api/ and kotlin-js-store/ are unchanged. The rehearsal's dry run has no MavenCentral task, four publish-to-rehearsal tasks and the cleanup ahead of them all. The signed rehearsal writes exactly GeneralTools, GeneralTools-jvm, GeneralTools-js and GeneralTools-wasm-js, each with its POM, module file, main artifact, sources and javadoc jars, every file signed, and each POM and module file identical to the generated one. The four javadoc jars hold one identical listing of 185 pages, with the index, the three package pages and the pages of Color, Point, Rectangle, TwoDoubles and AxisAlignedBox; the empty jars held none. A second rehearsal empties the repository (a planted file is gone) and writes the four components again. build succeeds with 406 JVM, 354 JS and 354 Wasm tests, runs build-logic's tests, and runs no Dokka task. The change set is the eight edited files and the new Rehearsal.kt beside the planning and generated board files.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-06T17:11:55Z",
          "ended": "2026-12-06T17:26:17Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-06T17:11:55Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-06",
              "at": "2026-12-06T17:26:17Z",
              "findings": {},
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "7-kotlin-multiplatform/25-convention-plugins/ca070e8d/tests/index.html",
              "note": "5 findings (1 minor, 4 other; 5 test), none in the code. The code is correct against the plan; the tests leave gaps: no test reaches the catalog helper's miss branches or the shared cleanup task's reuse branch, the build-logic tests are bound to one test set, no test fixes that set names are case-sensitive, and the configuration cache was not exercised on the API-reference and rehearsal tasks."
            }
          ]
        },
        {
          "since": "2026-12-06T18:34:29Z",
          "ended": "2026-12-06T18:52:17Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-06T18:34:29Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-06",
              "at": "2026-12-06T18:52:17Z",
              "findings": {
                "test": 6,
                "code": 0
              },
              "severity": {
                "minor": 6,
                "other": 0
              },
              "route": "on-the-spot",
              "note": "6 findings (6 minor; 6 test), none in the code. The code matches the revised plan, and the first review's gaps are closed; six small gaps are left. The rehearsal tests reach child projects only, not the root project the build applies the convention to; no test pins the test classes to their sets' packages; the seven set names are kept in more than one list; and the plan's test plan does not name the pre-commit check, does not record the configuration cache on the API-reference tasks, and does not list the test-set selection among its manual proofs. They are fixed on the spot, with no further review."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-06T17:26:17Z",
          "ended": "2026-12-06T18:34:29Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-06T18:33:35Z",
            "note": "build-tests-check"
          },
          "detail": "Passed. Each set's task runs its own tests: test 26, componentTest 6 (CatalogTest), integrationTest 7 (RehearsalWiringTest, SharedRehearsalCleanupTest), deterministicTest 13 (BuildLogicTestTasksTest, ParseTestLevelsTest), and gatingTest passes with none. Breaking the catalog's miss message fails the 2 missing-entry tests of 6; removing the cleanup's reuse branch fails 4 of 7 integration tests; changing the suffix the wiring picks tasks by fails 1 of 7; each break was reverted and the 26 tests pass again. check runs build-logic's test with no -PtestLevel, and exactly componentTest, integrationTest, deterministicTest, componentTest then integrationTest, or gatingTest for those selections. With a component test broken, check fails on componentTest under the component selection and succeeds under the deterministic one. The configuration cache stores and then reuses the component selection's check with no problem reported. build succeeds with 406 JVM, 354 JS and 354 Wasm tests and build-logic's 26, through its test task alone. The change set is the plan's list.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "name": "Revise the plan for tests of the catalog helper and the shared cleanup task, and for a per-set binding of the build-logic tests",
                "state": "done",
                "started": "2026-12-06T17:27:17Z",
                "finished": "2026-12-06T18:25:38Z",
                "report": "The plan gains a third step, the build's own tests. Each test set of build-logic gets a task of its own, which check runs when -PtestLevel selects it. The catalog helper gets component tests against mocks. The shared cleanup task and the rehearsal wiring get integration tests on Gradle's project model, with no keyring. The plan as it stood before is kept under superseded/."
              },
              {
                "name": "Add the case-sensitivity test and store and reuse the configuration cache on the API-reference and cleanup tasks",
                "state": "done",
                "started": "2026-12-06T17:27:17Z",
                "finished": "2026-12-06T17:28:58Z",
                "report": "The parser's tests now fix that set names are case-sensitive and that a padded unknown name is reported trimmed (10 tests pass). The configuration cache stored, then reused, an entry for the cleanup and API-reference tasks, with no problem reported."
              },
              {
                "name": "Build the tests and the binding the revised plan settles",
                "state": "done",
                "started": "2026-12-06T18:25:38Z",
                "finished": "2026-12-06T18:33:35Z",
                "report": "Passed. Each set's task runs its own tests: test 26, componentTest 6 (CatalogTest), integrationTest 7 (RehearsalWiringTest, SharedRehearsalCleanupTest), deterministicTest 13 (BuildLogicTestTasksTest, ParseTestLevelsTest), and gatingTest passes with none. Breaking the catalog's miss message fails the 2 missing-entry tests of 6; removing the cleanup's reuse branch fails 4 of 7 integration tests; changing the suffix the wiring picks tasks by fails 1 of 7; each break was reverted and the 26 tests pass again. check runs build-logic's test with no -PtestLevel, and exactly componentTest, integrationTest, deterministicTest, componentTest then integrationTest, or gatingTest for those selections. With a component test broken, check fails on componentTest under the component selection and succeeds under the deterministic one. The configuration cache stores and then reuses the component selection's check with no problem reported. build succeeds with 406 JVM, 354 JS and 354 Wasm tests and build-logic's 26, through its test task alone. The change set is the plan's list."
              }
            ]
          },
          "qa": [
            {
              "note": "5 findings (1 minor, 4 other; 5 test), none in the code. The code is correct against the plan; the tests leave gaps: no test reaches the catalog helper's miss branches or the shared cleanup task's reuse branch, the build-logic tests are bound to one test set, no test fixes that set names are case-sensitive, and the configuration cache was not exercised on the API-reference and rehearsal tasks.",
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-06",
              "at": "2026-12-06T17:26:17Z",
              "findings": {
                "test": 5,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 4
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "7-kotlin-multiplatform/25-convention-plugins/ca070e8d/tests/index.html"
            }
          ]
        },
        {
          "since": "2026-12-06T18:52:17Z",
          "ended": "2026-12-06T19:04:26Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-06T19:02:33Z",
            "note": "2 of 2 sub-steps done"
          },
          "detail": "The rehearsal tests now cover the root project, as the build applies the convention there. A new test checks that every test class of the build's own tests sits in one test set's package, and it fails when a class is placed under a wrongly cased set. The seven set names are kept in one list that the convention and the tests read. The plan now names the pre-commit check, records the configuration cache on the cleanup and Dokka tasks, and lists the test-set selection among its manual proofs. 29 tests pass (6 component, 10 integration, 13 deterministic), and the full build passes.",
          "remediation": {
            "pass": 2,
            "route": "on-the-spot",
            "steps": [
              {
                "name": "Test the rehearsal helpers on the root project, pin every test class to its set's package, and keep the set names in one list",
                "state": "done",
                "started": "2026-12-06T18:52:17Z",
                "finished": "2026-12-06T19:02:33Z",
                "report": "The rehearsal tests now cover the root project, as the build applies the convention there. A new test checks that every test class of the build's own tests sits in one test set's package, and it fails when a class is placed under a wrongly cased set. The seven set names are kept in one list that the convention and the tests read. The plan now names the pre-commit check, records the configuration cache on the cleanup and Dokka tasks, and lists the test-set selection among its manual proofs. 29 tests pass (6 component, 10 integration, 13 deterministic), and the full build passes."
              },
              {
                "name": "Name the pre-commit check in the test plan, record the configuration cache on the API-reference tasks, and list the test-set selection among the manual proofs",
                "state": "done",
                "started": "2026-12-06T18:52:17Z",
                "finished": "2026-12-06T19:02:33Z",
                "report": "The rehearsal tests now cover the root project, as the build applies the convention there. A new test checks that every test class of the build's own tests sits in one test set's package, and it fails when a class is placed under a wrongly cased set. The seven set names are kept in one list that the convention and the tests read. The plan now names the pre-commit check, records the configuration cache on the cleanup and Dokka tasks, and lists the test-set selection among its manual proofs. 29 tests pass (6 component, 10 integration, 13 deterministic), and the full build passes."
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-06",
              "at": "2026-12-06T18:52:17Z",
              "findings": {
                "test": 6,
                "code": 0
              },
              "severity": {
                "minor": 6,
                "other": 0
              },
              "route": "on-the-spot",
              "note": "6 findings (6 minor; 6 test), none in the code. The code matches the revised plan, and the first review's gaps are closed; six small gaps are left. The rehearsal tests reach child projects only, not the root project the build applies the convention to; no test pins the test classes to their sets' packages; the seven set names are kept in more than one list; and the plan's test plan does not name the pre-commit check, does not record the configuration cache on the API-reference tasks, and does not list the test-set selection among its manual proofs. They are fixed on the spot, with no further review."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-06T19:04:26Z",
          "ended": "2026-12-06T20:19:12Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-06T20:17:01Z",
            "note": "7 of 7 tasks done"
          },
          "detail": "Document: 7 of 7 tasks done; every task done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-06T19:04:26Z",
                "finished": "2026-12-06T19:12:38Z",
                "report": "The documentation check found eleven points in the build's comments and KDoc to correct, and one, the theme of the API reference, that is left to the issue on Dokka in CI and the site."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-06T19:12:38Z",
                "finished": "2026-12-06T19:24:58Z",
                "report": "The build's KDoc now states each contract without the reasoning behind it, and its comments say what holds. A second review left three wordings, which were corrected. dokkaGeneratePublicationHtml runs with failOnWarning and reports no warnings."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-06T19:24:58Z",
                "report": "The build's KDoc now states each contract without the reasoning behind it, and its comments say what holds. A second review left three wordings, which were corrected. dokkaGeneratePublicationHtml runs with failOnWarning and reports no warnings."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-06T19:24:58Z",
                "finished": "2026-12-06T19:55:45Z",
                "report": "The as-built record lists four departures from the plan: the rehearsal tests on a root project, the test of each test class's set package, one list of the set names, and the build's reworded comments. The consequences record the open follow-ups and four known gaps, and no assumption of the plan failed."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-06T19:55:45Z",
                "finished": "2026-12-06T19:57:16Z",
                "report": "The README and the CHANGELOG already describe the build as it stands: each step wrote its text as the plan words it, under Unreleased."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-06T19:58:04Z",
                "finished": "2026-12-06T20:13:33Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-06T20:13:33Z",
                "finished": "2026-12-06T20:17:01Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-06T20:19:12Z",
          "ended": "2026-12-06T20:19:32Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-06T20:19:12Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-06T20:19:32Z",
          "ended": "2026-12-06T20:20:36Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-06T20:20:28Z"
          },
          "detail": "Landed in PR #39."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "note": "5 findings (1 minor, 4 other; 5 test), none in the code. The code is correct against the plan; the tests leave gaps: no test reaches the catalog helper's miss branches or the shared cleanup task's reuse branch, the build-logic tests are bound to one test set, no test fixes that set names are case-sensitive, and the configuration cache was not exercised on the API-reference and rehearsal tasks.",
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-06",
        "at": "2026-12-06T17:26:17Z",
        "findings": {
          "test": 5,
          "code": 0
        },
        "severity": {
          "minor": 1,
          "other": 4
        },
        "route": "re-plan-then-remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "7-kotlin-multiplatform/25-convention-plugins/ca070e8d/tests/index.html"
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-06",
        "at": "2026-12-06T18:52:17Z",
        "findings": {
          "test": 6,
          "code": 0
        },
        "severity": {
          "minor": 6,
          "other": 0
        },
        "route": "on-the-spot",
        "note": "6 findings (6 minor; 6 test), none in the code. The code matches the revised plan, and the first review's gaps are closed; six small gaps are left. The rehearsal tests reach child projects only, not the root project the build applies the convention to; no test pins the test classes to their sets' packages; the seven set names are kept in more than one list; and the plan's test plan does not name the pre-commit check, does not record the configuration cache on the API-reference tasks, and does not list the test-set selection among its manual proofs. They are fixed on the spot, with no further review."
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
    "asked": [
      {
        "step": "plan",
        "text": "Once the -PtestLevel parser is a plain function in build-logic, does it get tests of its own, and does ./gradlew build run them?",
        "options": [
          "No tests: the parser is proven only by one-off -PtestLevel runs.",
          "A test class in the deterministic set, run by hand with ./gradlew :build-logic:test; ./gradlew build and CI stay as they are.",
          "The same test class, and the module's check depends on build-logic's test, so ./gradlew build and CI run it."
        ],
        "answer": null,
        "asked": "2026-12-05T14:59:44Z",
        "answered": "2026-12-05T16:51:36Z"
      },
      {
        "step": "plan",
        "text": "What does the rehearsal file repository hold between runs?",
        "options": [
          "It accumulates, reset only by ./gradlew clean, so the documented rehearsal command starts with clean.",
          "The build empties it at the start of every invocation that publishes to it.",
          "It keeps each version side by side."
        ],
        "answer": null,
        "asked": "2026-12-05T14:59:44Z",
        "answered": "2026-12-05T16:51:36Z"
      }
    ],
    "waits": [
      {
        "step": "plan",
        "since": "2026-12-05T14:59:44Z",
        "ended": "2026-12-05T16:51:36Z",
        "by": "halted"
      },
      {
        "step": "plan",
        "since": "2026-12-06T15:47:40Z",
        "ended": "2026-12-06T15:47:51Z",
        "by": "halted"
      }
    ],
    "outages": [
      {
        "step": "plan",
        "since": "2026-12-05T17:18:11Z",
        "ended": "2026-12-06T15:47:40Z",
        "reason": "The run was stopped at the maintainer's word during the plan's write stage, with a handoff, and is taken up again from it at the maintainer's word."
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-06T19:04:26Z",
          "finished": "2026-12-06T19:12:38Z",
          "report": "The documentation check found eleven points in the build's comments and KDoc to correct, and one, the theme of the API reference, that is left to the issue on Dokka in CI and the site."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-06T19:12:38Z",
          "finished": "2026-12-06T19:24:58Z",
          "report": "The build's KDoc now states each contract without the reasoning behind it, and its comments say what holds. A second review left three wordings, which were corrected. dokkaGeneratePublicationHtml runs with failOnWarning and reports no warnings."
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-06T19:24:58Z",
          "report": "The build's KDoc now states each contract without the reasoning behind it, and its comments say what holds. A second review left three wordings, which were corrected. dokkaGeneratePublicationHtml runs with failOnWarning and reports no warnings."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-06T19:24:58Z",
          "finished": "2026-12-06T19:55:45Z",
          "report": "The as-built record lists four departures from the plan: the rehearsal tests on a root project, the test of each test class's set package, one list of the set names, and the build's reworded comments. The consequences record the open follow-ups and four known gaps, and no assumption of the plan failed."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-06T19:55:45Z",
          "finished": "2026-12-06T19:57:16Z",
          "report": "The README and the CHANGELOG already describe the build as it stands: each step wrote its text as the plan words it, under Unreleased."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-06T19:58:04Z",
          "finished": "2026-12-06T20:13:33Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-06T20:13:33Z",
          "finished": "2026-12-06T20:17:01Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-12-05",
      "ref": "research/README.md#verification-results",
      "note": "This unit's own research, on how `build-logic` runs JUnit 5 tests of its own on Gradle 9.0.0 and how the module's `check` runs them: JUnit 5.14.5 through its BOM, kept in the version catalog, with the launcher declared, and Gradle's task reference into the included build. Every load-bearing claim held at its source; every other point stands on the parent's research, at the versions this build still uses."
    },
    {
      "column": "gap",
      "label": "Gap from the parent's research",
      "date": "2026-11-22",
      "ref": "../research/README.md#build-structure-convention-plugins-and-the-version-catalog",
      "note": "The parent's verified research: an included `build-logic` build of precompiled script plugins and plain Kotlin classes, reading the version catalog through its string API; Dokka 2 in V2 mode for the javadoc jars; each step proved by comparing the publication files, observed in a scratch build to leave them byte-identical but for the javadoc jars."
    },
    {
      "column": "considered",
      "label": "Architecture signed off",
      "date": "2026-11-22",
      "ref": "../architecture.md#112-remaining-units-and-landing-order",
      "note": "The parent's architecture: this unit fourth in the landing order, after the version catalog and before the Java floor, its two steps, the conventions it adds and what each step leaves provable."
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-06",
      "ref": "plan.md",
      "note": "Two steps in one pull request. First three convention plugins in an included `build-logic` build, with the parser's tests run by `check` and the group and the version in `gradle.properties`; then Dokka's pages in the four javadoc jars under `failOnWarning`, and a signed rehearsal repository emptied at the start of every run. Proved by byte-identical publication files after step 1 and only the javadoc jars changing after step 2; no version moves. The plan adds three options of its own: the parser tests run by hand or not at all, and a guarded `check` dependency, all declined; and two ways to keep the rehearsal repository between runs, both declined."
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-06",
      "ref": "PR #39",
      "note": "merged as 56d93e9"
    }
  ],
  "trail": [
    {
      "date": "2026-12-05",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-05",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (The maintainer's answers to two questions on the plan: whether the test-set parser gets tests of its own, and what the rehearsal repository holds between runs.)"
    },
    {
      "date": "2026-12-05",
      "column": "verdict",
      "label": "Resumed at the plan"
    },
    {
      "date": "2026-12-05",
      "column": "gap",
      "label": "Research planning: 0 questions drafted"
    },
    {
      "date": "2026-12-05",
      "column": "gap",
      "label": "Research started: `build-logic-tests`"
    },
    {
      "date": "2026-12-05",
      "column": "gap",
      "label": "Research returned: `build-logic-tests`",
      "ref": "research/build-logic-tests.md"
    },
    {
      "date": "2026-12-05",
      "column": "gap",
      "label": "Verification started: 1 finding"
    },
    {
      "date": "2026-12-05",
      "column": "gap",
      "label": "Research verified; the plan next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-12-05",
      "column": "verdict",
      "label": "Plan stage: write · re-pass: done — The unit's slice holds against the build as the version catalog left it: the cited blocks of build.gradle.kts moved by a line at most, the catalog names its plugin aliases kotlin-multiplatform and vanniktech-maven-publish, the release-set members wait for the module split, and the README's release step that sets the version in build.gradle.kts becomes this unit's to correct."
    },
    {
      "date": "2026-12-05",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (The maintainer's word to take the work up again. The research is committed; the plan's draft had only just started and begins afresh.)"
    },
    {
      "date": "2026-12-06",
      "column": "verdict",
      "label": "Resumed at the plan"
    },
    {
      "date": "2026-12-06",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The draft moves the shared build configuration into three conventions in an included build, with the test-level parser's deterministic tests wired into check, then makes each javadoc jar its Dokka output and adds a signed rehearsal repository, each step proved by an unchanged publication comparison."
    },
    {
      "date": "2026-12-06",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The check found the rehearsal wiring reading each publish task's repository before the publishing plugin sets it, so the plan now selects those tasks by name, and it also corrected the Dokka probe's source path, the order of both proof stages, when each step is committed and the interfaces with the module split, after which the plan was accepted."
    },
    {
      "date": "2026-12-06",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences record lists the four javadoc jars as the only published files that change, what the maintainer now runs to build, test and rehearse a release, the adoption verdicts carried out, and the one shared rehearsal cleanup task that the module split keeps for all three modules."
    },
    {
      "date": "2026-12-06",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Branch `feat/issue-25-convention-plugins` cut; implementation starts at conventions"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "conventions done; conventions-check current: Conventions proof"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "conventions-check done; api-reference current: The API reference"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "api-reference done; api-reference-check current: API reference proof"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Implementation done (4 stages); Quality Review next"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Quality Review 1: changes requested"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Resolution: 2 sub-steps current in parallel: Revise the plan for tests of the catalog helper and the shared cleanup task, and for a per-set binding of the build-logic tests | Add the case-sensitivity test and store and reuse the configuration cache on the API-reference and cleanup tasks"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Resolution: 1 sub-step done; Revise the plan for tests of the catalog helper and the shared cleanup task, and for a per-set binding of the build-logic tests current"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Resolution: 2 sub-steps done; Build the tests and the binding the revised plan settles current"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Resolution: build-tests"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Resolution: build-tests-check"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Quality Review 2: changes requested, 6 findings (6 minor; 6 test)"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Correction of Quality Review 2: 2 sub-steps current in parallel: Test the rehearsal helpers on the root project, pin every test class to its set's package, and keep the set names in one list | Name the pre-commit check in the test plan, record the configuration cache on the API-reference tasks, and list the test-set selection among the manual proofs"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Correction of Quality Review 2: 2 sub-steps done; every sub-step done"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Document: 5 of 7 tasks done"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Document: every task done"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-06",
      "column": "built",
      "label": "Landed in PR #39, merge 56d93e9",
      "ref": "PR #39"
    }
  ],
  "rows": [
    {
      "id": "build-logic-build",
      "group": "Code",
      "name": "The included `build-logic` build",
      "where": "build-logic/, settings.gradle.kts",
      "system": "build-logic",
      "gap": {
        "kind": "missing",
        "summary": "The repository has no `build-logic` build. Every piece of build configuration sits in the one module's script and the settings include no build, so nothing is there for a second module to apply. Nor is anything there for such a build to test its own code with: the catalog names no JUnit library, and Gradle 9.0.0 no longer supplies the JUnit Platform launcher a JUnit 5 test task needs.",
        "evidence": [
          "`settings.gradle.kts:1-5` — the toolchain resolver and the root project's name, and no `includeBuild`",
          "`build.gradle.kts:12-18` — the module applies the Kotlin and publishing plugins itself, under a comment on why `kotlin-dsl` is not applied (`:13-15`)",
          "`gradle/libs.versions.toml:5-28` — no JUnit version and no JUnit library",
          "`gradle/wrapper/gradle-wrapper.properties:4` — Gradle 9.0.0, which adds no JUnit Platform launcher to a test task and fails one that discovers no tests"
        ],
        "source": "../architecture.md §3.1",
        "link": "../architecture.md#31-this-repository-at-the-baseline",
        "detail": "The test framework's part of the gap is from this unit's own research, which confirmed it at Gradle 9.0.0 ([`build-logic`'s own tests](research/README.md#build-logics-own-tests))."
      },
      "options": [
        {
          "id": "included-build-logic",
          "name": "An included `build-logic` build, brought in through `pluginManagement { includeBuild(\"build-logic\") }`, with precompiled script plugins as the entry points and plain Kotlin classes for the logic",
          "verdict": "accepted",
          "why": "The organization's convention names a `build-logic` build, and what more than one module needs is then written once. `kotlin-dsl` is applied in `build-logic` only and never reaches a module's test classpath, so the module script's comment on it goes.",
          "source": "../architecture.md S12",
          "link": "../architecture.md#s12-build-logic"
        },
        {
          "id": "buildsrc-or-one-plugin",
          "name": "`buildSrc`, or one plugin class for every module",
          "verdict": "declined",
          "why": "A change to `buildSrc` invalidates the whole build, and one plugin for every module would force the Kotlin plugin onto the umbrella the module split adds.",
          "wins": "If the build had one kind of module.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "The included `build-logic` build is brought in by `pluginManagement { includeBuild(\"build-logic\") }` in `settings.gradle.kts` and holds the shared build configuration.",
            "state": "as-planned"
          },
          {
            "text": "Its three conventions, `generaltools.published-library`, `generaltools.kotlin-multiplatform-library` and `generaltools.test-sets`, are precompiled script plugins named by their files.",
            "state": "as-planned"
          },
          {
            "text": "`com.spartanlabs.generaltools.build` holds the plain Kotlin beside them: `GeneralToolsBuild`, `Catalog`, `parseTestLevels` and, beside it, `buildLogicTestTasks`, and in `Rehearsal.kt` the rehearsal repository's directory and its shared cleanup task.",
            "state": "amended"
          },
          {
            "text": "`GeneralToolsBuild` is the only public declaration, holding the Java floor, Dokka's publication task and the rehearsal repository's name, directory and cleanup task; `Catalog`, `parseTestLevels`, `buildLogicTestTasks` and the rehearsal helpers are `internal`.",
            "state": "as-planned"
          },
          {
            "text": "The catalog holds JUnit 5.14.5 as `junit-bom`, with `junit-jupiter` and `junit-platform-launcher` taking their version from it, and MockK 1.14.13 for the component tests; `build-logic` runs its tests on the JUnit Platform through `test`, which runs every set, and a task for each of the seven test sets, `gatingTest` to `uatTest`, each filtered to its set's package and passing when the set has no tests.",
            "state": "amended"
          }
        ],
        "changes": [
          {
            "what": "`build-logic`'s build script registers a test task for each of the seven test sets beside `test`, each filtered to its set's package and passing when the set has no tests; MockK joins its test dependencies, and `buildLogicTestTasks` joins the parser in `TestLevels.kt`.",
            "why": "Quality Review 1 found build-logic's tests bound to one test set: `-PtestLevel=deterministic` ran all of them and `-PtestLevel=component` none. The revised plan's third step gives each set a task of its own, so a selection runs build-logic's tests of the selected sets and no others, as it does the library's.",
            "when": "Resolution",
            "link": "plan.md#the-builds-own-tests-step-3"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "An included `build-logic` build, brought in by `pluginManagement { includeBuild(\"build-logic\") }` in `settings.gradle.kts`, holds the shared build configuration.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "The conventions. An included build, `build-logic`, brought in by `pluginManagement { includeBuild(\"build-logic\") }` in `settings.gradle.kts`, holds three precompiled script plugins and plain Kotlin beside them: · `generaltools.published-library`: the publishing plugin, `publishToMavenCentral()`, `signAllPublications()` and the shared POM metadata (URL, inception year, licence, developer, SCM); platform-neutral; · `generaltools.kotlin-multiplatform-library`: the Kotlin pins and their derivation, the targets, `explicitApi()`, `abiValidation()`, the `kotlin-stdlib` split, the test dependencies, …",
              "hash": "d119aa25af5c"
            }
          },
          {
            "text": "Its three conventions are precompiled script plugins, each plugin's id being its file name.",
            "ref": "plan.md#the-layout",
            "excerpt": {
              "ref": "plan.md#the-layout",
              "heading": "The layout",
              "paragraph": "The three conventions are precompiled script plugins with no `package` declaration, so each plugin's id is its file name less `.gradle.kts`. The plain Kotlin sits in `com.spartanlabs.generaltools.build`, and each test package mirrors it below `com.spartanlabs` as `com.spartanlabs.testing.<set>.generaltools.build`, for the set its tests are in.",
              "hash": "2d83b10e5735"
            }
          },
          {
            "text": "The logic beside them is plain Kotlin in `com.spartanlabs.generaltools.build`: the shared constants, the catalog helper, the `-PtestLevel` parser and the rehearsal repository's directory and cleanup task.",
            "ref": "plan.md#the-layout",
            "excerpt": {
              "ref": "plan.md#the-layout",
              "heading": "The layout",
              "paragraph": "The three conventions are precompiled script plugins with no `package` declaration, so each plugin's id is its file name less `.gradle.kts`. The plain Kotlin sits in `com.spartanlabs.generaltools.build`, and each test package mirrors it below `com.spartanlabs` as `com.spartanlabs.testing.<set>.generaltools.build`, for the set its tests are in.",
              "hash": "2d83b10e5735"
            }
          },
          {
            "text": "`GeneralToolsBuild` is the only public declaration of `build-logic`, because module scripts compile apart from it and read its constants.",
            "ref": "plan.md#failure-paths-mutability-and-visibility",
            "excerpt": {
              "ref": "plan.md#failure-paths-mutability-and-visibility",
              "heading": "Failure paths, mutability and visibility",
              "paragraph": "R-29: an expected failure returns a `Result`, a programmer error throws; the one place a `Result` is unwrapped is the test-set convention.",
              "hash": "6a64b2ffb151"
            }
          },
          {
            "text": "The catalog gains JUnit 5.14.5, aligned by its BOM with the JUnit Platform launcher, for `build-logic`'s own tests.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "The conventions. An included build, `build-logic`, brought in by `pluginManagement { includeBuild(\"build-logic\") }` in `settings.gradle.kts`, holds three precompiled script plugins and plain Kotlin beside them: · `generaltools.published-library`: the publishing plugin, `publishToMavenCentral()`, `signAllPublications()` and the shared POM metadata (URL, inception year, licence, developer, SCM); platform-neutral; · `generaltools.kotlin-multiplatform-library`: the Kotlin pins and their derivation, the targets, `explicitApi()`, `abiValidation()`, the `kotlin-stdlib` split, the test dependencies, …",
              "hash": "d119aa25af5c"
            }
          }
        ],
        "defense": "One new included build holds the shared configuration: three precompiled script plugins, four plain Kotlin files beside them and one test class, applied by the one module today and by the module split's modules later. It is build tooling, not library API, and in this step it changes no published file.",
        "steps": [
          {
            "id": "build-logic",
            "what": "Add `build-logic` with its settings, which import the catalog as `libs`, and its build script, with `kotlin-dsl`, the plugin markers and JUnit; include it from `settings.gradle.kts` through `pluginManagement`.",
            "files": [
              "settings.gradle.kts",
              "build-logic/settings.gradle.kts",
              "build-logic/build.gradle.kts"
            ],
            "check": "Check F: `./gradlew build` lists `:build-logic:test` and still runs 406, 354 and 354 tests",
            "link": "plan.md#build-logicbuildgradlekts-new"
          },
          {
            "id": "constants",
            "what": "Add `GeneralToolsBuild`, the build's one public declaration, holding the shared constants the module scripts read.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/GeneralToolsBuild.kt"
            ],
            "check": "Check L: the change set holds the nine new `build-logic` files and nothing unplanned",
            "link": "plan.md#build-logicsrcmainkotlincomspartanlabsgeneraltoolsbuildgeneraltoolsbuildkt-new"
          }
        ],
        "tests": [
          "deterministic: `ParseTestLevelsTest` runs as `build-logic`'s own `test` (the test-set convention's Row); the build itself is proved by the publication comparison, not by a named test set"
        ],
        "risks": [
          "Renaming the included build throws at configuration where the test-set convention names it; the settings and the convention change together",
          "The precompiled script plugins are assumed to see `build-logic`'s `internal` declarations; if not, the four the scripts import lose `internal` and nothing else moves",
          "CI's Linux and Temurin 17 build `build-logic` for the first time on the push; a fault is read from its log"
        ],
        "source": "plan.md Requirements 1, The layout, Failure paths, Assumptions 3 and 7",
        "link": "plan.md#the-layout"
      }
    },
    {
      "id": "publishing-convention",
      "group": "Code",
      "name": "The publishing convention",
      "where": "build.gradle.kts:122-153",
      "system": "build-logic",
      "gap": {
        "kind": "debt",
        "summary": "Publishing is configured in the module's own script. Signing, the shared POM metadata, the coordinates and the platform line sit together in one `mavenPublishing {}` block that a second module would have to copy.",
        "evidence": [
          "`build.gradle.kts:122-153` — `publishToMavenCentral()`, `signAllPublications()`, the coordinates, the platform line and the POM",
          "`build.gradle.kts:127` — the platform line, `KotlinMultiplatform(...)`, a call that needs the Kotlin plugin applied first"
        ],
        "source": "../architecture.md §8.2",
        "link": "../architecture.md#82-adoption-verdicts"
      },
      "options": [
        {
          "id": "platform-neutral-publishing",
          "name": "A platform-neutral publishing convention with the publishing plugin, signing and the shared POM; the platform line in the library convention, the coordinates and the description in the module's script",
          "verdict": "accepted",
          "why": "Every published module shares the signing and the POM, while the platform call is each library's own and needs its Kotlin plugin applied first; the module keeps what is its own.",
          "source": "../architecture.md §8.2",
          "link": "../architecture.md#82-adoption-verdicts"
        },
        {
          "id": "applied-plugin-detection",
          "name": "The publishing plugin's platform detection from the applied plugins",
          "verdict": "declined",
          "why": "It is incubating, and what it detects depends on the order the plugins are applied in.",
          "source": "../research/README.md, Build structure",
          "link": "../research/README.md#build-structure-convention-plugins-and-the-version-catalog"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`generaltools.published-library` applies the publishing plugin and sets `publishToMavenCentral()`, `signAllPublications()` and the shared POM: URL, inception year, licence, developer and SCM.",
            "state": "as-planned"
          },
          {
            "text": "It applies the publishing plugin alone and states no platform.",
            "state": "as-planned"
          },
          {
            "text": "`configure(KotlinMultiplatform(...))` sits in the multiplatform-library convention, after the Kotlin plugin is applied.",
            "state": "as-planned"
          },
          {
            "text": "`repositories { mavenCentral() }` is declared in the publishing convention, with a comment saying why not in the settings.",
            "state": "as-planned"
          },
          {
            "text": "`build.gradle.kts` keeps `coordinates(...)` and the POM name and description.",
            "state": "as-planned"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`generaltools.published-library` applies the publishing plugin, the upload to Maven Central, the signing of every publication and the shared POM metadata.",
            "ref": "plan.md#composition",
            "excerpt": {
              "ref": "plan.md#composition",
              "heading": "Composition",
              "paragraph": "The Kotlin plugin is applied before the publishing plugin because `configure(KotlinMultiplatform(...))` checks the Kotlin plugin at call time, which is also why the call sits in the multiplatform convention and not in the platform-neutral publishing one.",
              "hash": "3355b1ab0e4e"
            }
          },
          {
            "text": "The publishing convention applies no Kotlin or Java plugin and states no platform, so every published module can apply it.",
            "ref": "plan.md#composition",
            "excerpt": {
              "ref": "plan.md#composition",
              "heading": "Composition",
              "paragraph": "The Kotlin plugin is applied before the publishing plugin because `configure(KotlinMultiplatform(...))` checks the Kotlin plugin at call time, which is also why the call sits in the multiplatform convention and not in the platform-neutral publishing one.",
              "hash": "3355b1ab0e4e"
            }
          },
          {
            "text": "The platform line, `configure(KotlinMultiplatform(...))`, sits in the multiplatform-library convention, because it needs the Kotlin plugin applied first.",
            "ref": "plan.md#composition",
            "excerpt": {
              "ref": "plan.md#composition",
              "heading": "Composition",
              "paragraph": "The Kotlin plugin is applied before the publishing plugin because `configure(KotlinMultiplatform(...))` checks the Kotlin plugin at call time, which is also why the call sits in the multiplatform convention and not in the platform-neutral publishing one.",
              "hash": "3355b1ab0e4e"
            }
          },
          {
            "text": "The project's `mavenCentral()` repository is declared in the publishing convention, not in the settings, because the Kotlin plugin adds project repositories of its own.",
            "ref": "plan.md#composition",
            "excerpt": {
              "ref": "plan.md#composition",
              "heading": "Composition",
              "paragraph": "The Kotlin plugin is applied before the publishing plugin because `configure(KotlinMultiplatform(...))` checks the Kotlin plugin at call time, which is also why the call sits in the multiplatform convention and not in the platform-neutral publishing one.",
              "hash": "3355b1ab0e4e"
            }
          },
          {
            "text": "The module's script keeps its coordinates and its POM name and description.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "The conventions. An included build, `build-logic`, brought in by `pluginManagement { includeBuild(\"build-logic\") }` in `settings.gradle.kts`, holds three precompiled script plugins and plain Kotlin beside them: · `generaltools.published-library`: the publishing plugin, `publishToMavenCentral()`, `signAllPublications()` and the shared POM metadata (URL, inception year, licence, developer, SCM); platform-neutral; · `generaltools.kotlin-multiplatform-library`: the Kotlin pins and their derivation, the targets, `explicitApi()`, `abiValidation()`, the `kotlin-stdlib` split, the test dependencies, …",
              "hash": "d119aa25af5c"
            }
          }
        ],
        "defense": "One platform-neutral convention carries what every publication shares, so each published module of the later split applies it as it is; the module keeps its coordinates, name and description. Step 1 moves the lines unchanged, so every POM stays byte-identical.",
        "steps": [
          {
            "id": "plugins",
            "what": "Write `generaltools.published-library` in its step-1 form: the publishing plugin, `mavenCentral()`, the upload to Maven Central, the signing of every publication and the shared POM.",
            "files": [
              "build-logic/src/main/kotlin/generaltools.published-library.gradle.kts"
            ],
            "check": "Check D: every generated POM and module file is byte-identical to the before-state",
            "link": "plan.md#build-logicsrcmainkotlingeneraltoolspublished-librarygradlekts-new-step-1-form"
          },
          {
            "id": "module",
            "what": "Cut `build.gradle.kts` to the module's own lines: its three dependencies, `coordinates(...)`, and its POM name and description.",
            "files": [
              "build.gradle.kts"
            ],
            "check": "Check L: the script is cut to about thirty lines",
            "link": "plan.md#buildgradlekts-after-step-1-and-unchanged-by-step-2"
          }
        ],
        "tests": [
          "none in a named test set: the publication comparison, check D, proves the move"
        ],
        "risks": [
          "The Kotlin plugin must be applied before the publishing plugin, because `configure(KotlinMultiplatform(...))` checks it at call time; so the platform line sits in the library convention",
          "Declared in the settings, `mavenCentral()` would be ignored, because the Kotlin plugin adds project repositories of its own"
        ],
        "source": "plan.md Requirements 1-2, Composition",
        "link": "plan.md#composition"
      }
    },
    {
      "id": "multiplatform-library-convention",
      "group": "Code",
      "name": "The multiplatform-library convention",
      "where": "build.gradle.kts:27-93",
      "system": "target-and-compatibility-configuration",
      "gap": {
        "kind": "debt",
        "summary": "The multiplatform settings are written in the module's script. The pins, the targets, `explicitApi()`, `abiValidation()`, the stdlib split, the test dependencies and the Java floor constant would all be copied by a second library module.",
        "evidence": [
          "`build.gradle.kts:27-31` — the floors: the language and API pin read from the catalog, and `jvmFloor = 17`",
          "`build.gradle.kts:33-93` — `jvmToolchain`, `explicitApi()`, the pins, the three targets, `abiValidation()` and the dependencies by source set"
        ],
        "source": "../architecture.md §8.2",
        "link": "../architecture.md#82-adoption-verdicts"
      },
      "options": [
        {
          "id": "multiplatform-convention",
          "name": "The pins, the targets, `explicitApi()`, `abiValidation()`, the stdlib split and the test dependencies in a multiplatform-library convention, and the Java floor a shared constant of `build-logic`",
          "verdict": "accepted",
          "why": "The core module applies it as it is and keeps its own dependencies: kotlin-logging, slf4j-api and commons-io stay in its script. The floor constant moves without changing what it drives, which the Java floor unit changes.",
          "source": "../architecture.md §8.2",
          "link": "../architecture.md#82-adoption-verdicts"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`generaltools.kotlin-multiplatform-library` applies the Kotlin Multiplatform plugin, then `generaltools.published-library`, then `generaltools.test-sets`.",
            "state": "as-planned"
          },
          {
            "text": "It holds the language and API pins derived from the catalog's `kotlin-floor`, the `jvm`, `js` and `wasmJs` targets, `explicitApi()`, `abiValidation()`, the `kotlin-stdlib` split, the test dependencies and `useJUnitPlatform()`.",
            "state": "as-planned"
          },
          {
            "text": "`GeneralToolsBuild.JAVA_FLOOR`, 17, drives `jvmToolchain`, the `jvm` target's `jvmTarget` and its `TargetJvmVersion` attribute, as the literal did.",
            "state": "as-planned"
          },
          {
            "text": "`build.gradle.kts` applies only this convention and keeps kotlin-logging, slf4j-api and commons-io.",
            "state": "as-planned"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`generaltools.kotlin-multiplatform-library` applies the Kotlin Multiplatform plugin, then `generaltools.published-library`, then `generaltools.test-sets`.",
            "ref": "plan.md#composition",
            "excerpt": {
              "ref": "plan.md#composition",
              "heading": "Composition",
              "paragraph": "The Kotlin plugin is applied before the publishing plugin because `configure(KotlinMultiplatform(...))` checks the Kotlin plugin at call time, which is also why the call sits in the multiplatform convention and not in the platform-neutral publishing one.",
              "hash": "3355b1ab0e4e"
            }
          },
          {
            "text": "The multiplatform-library convention holds the Kotlin pins and their derivation, the targets, `explicitApi()`, `abiValidation()`, the `kotlin-stdlib` split, the test dependencies and the JUnit Platform.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "The conventions. An included build, `build-logic`, brought in by `pluginManagement { includeBuild(\"build-logic\") }` in `settings.gradle.kts`, holds three precompiled script plugins and plain Kotlin beside them: · `generaltools.published-library`: the publishing plugin, `publishToMavenCentral()`, `signAllPublications()` and the shared POM metadata (URL, inception year, licence, developer, SCM); platform-neutral; · `generaltools.kotlin-multiplatform-library`: the Kotlin pins and their derivation, the targets, `explicitApi()`, `abiValidation()`, the `kotlin-stdlib` split, the test dependencies, …",
              "hash": "d119aa25af5c"
            }
          },
          {
            "text": "The Java floor becomes the constant `GeneralToolsBuild.JAVA_FLOOR`, and its three current uses move into the convention as they are.",
            "ref": "plan.md#step-1",
            "excerpt": {
              "ref": "plan.md#step-1",
              "heading": "Step 1",
              "paragraph": "",
              "hash": "88c3401aef23"
            }
          },
          {
            "text": "The library's script applies only this convention and keeps kotlin-logging, slf4j-api and commons-io as its own dependencies.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "The conventions. An included build, `build-logic`, brought in by `pluginManagement { includeBuild(\"build-logic\") }` in `settings.gradle.kts`, holds three precompiled script plugins and plain Kotlin beside them: · `generaltools.published-library`: the publishing plugin, `publishToMavenCentral()`, `signAllPublications()` and the shared POM metadata (URL, inception year, licence, developer, SCM); platform-neutral; · `generaltools.kotlin-multiplatform-library`: the Kotlin pins and their derivation, the targets, `explicitApi()`, `abiValidation()`, the `kotlin-stdlib` split, the test dependencies, …",
              "hash": "d119aa25af5c"
            }
          }
        ],
        "defense": "The core of the old script moves whole into the convention the module applies, and the Java floor becomes one shared constant driving the same three settings as before; only the library's own three dependencies stay in its script.",
        "steps": [
          {
            "id": "plugins",
            "what": "Write `generaltools.kotlin-multiplatform-library`: the Kotlin plugin, then the publishing and test-set conventions; the pins and their derivation, the targets, `explicitApi()`, `abiValidation()`, the stdlib split, the test dependencies, the JUnit Platform and the platform line.",
            "files": [
              "build-logic/src/main/kotlin/generaltools.kotlin-multiplatform-library.gradle.kts",
              "build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/GeneralToolsBuild.kt"
            ],
            "check": "Checks C and E: the resolved graph and both API dumps are unchanged",
            "link": "plan.md#build-logicsrcmainkotlingeneraltoolskotlin-multiplatform-librarygradlekts-new-step-1-form"
          },
          {
            "id": "module",
            "what": "Apply only this convention in `build.gradle.kts`, which keeps kotlin-logging, slf4j-api and commons-io.",
            "files": [
              "build.gradle.kts"
            ],
            "check": "Check F: `./gradlew build` runs 406, 354 and 354 tests",
            "link": "plan.md#buildgradlekts-after-step-1-and-unchanged-by-step-2"
          }
        ],
        "tests": [
          "the existing tests of every set, through `jvmTest`, `jsNodeTest` and `wasmJsNodeTest`: run for their counts, which prove the moved test configuration, not to re-check the library"
        ],
        "risks": [
          "The web test tasks are assumed to behave under the convention as under the script; if their counts differ, the convention is corrected until they hold",
          "The pins' derivation stays inline while it has one reader; the module split's JVM convention will be its second"
        ],
        "source": "plan.md Requirements 1-2, Composition, Interfaces with sibling units",
        "link": "plan.md#composition"
      }
    },
    {
      "id": "test-set-convention",
      "group": "Code",
      "name": "The `-PtestLevel` filter",
      "where": "build.gradle.kts:97-120",
      "system": "build-logic",
      "gap": {
        "kind": "debt",
        "summary": "The test-set filter is a block of the module's script. Its list of sets, its parsing and its filter on every test task would be repeated in each module that has tests. Its parser has no test of its own, so nothing `./gradlew build` runs would catch a change to its rules.",
        "evidence": [
          "`build.gradle.kts:97-120` — the seven sets, `parseTestLevels` and the filter on every `AbstractTestTask`",
          "`build.gradle.kts:100-106` — `parseTestLevels`, whose rules (blank entries ignored, duplicates dropped, an unknown set the failure) no test class reads",
          "`.github/workflows/Build.yml:19-20` — `./gradlew build`, the one build step CI runs"
        ],
        "source": "../architecture.md §8.2",
        "link": "../architecture.md#82-adoption-verdicts",
        "detail": "The untested parser is from this unit's own research, which also confirmed that the main build's `check` can reach a test task of an included build at Gradle 9.0.0 ([How `check` runs them](research/README.md#how-check-runs-them))."
      },
      "options": [
        {
          "id": "test-set-plugin",
          "name": "A test-set convention, applied by each library convention, with the parsing as a plain function",
          "verdict": "accepted",
          "why": "Every library module selects its test sets the same way, and logic that deserves a name or a test is a plain Kotlin class beside the convention plugins.",
          "source": "../architecture.md S12",
          "link": "../architecture.md#s12-build-logic"
        },
        {
          "id": "parser-tests-by-hand",
          "name": "A test class in the deterministic set, run by hand with `./gradlew :build-logic:test`",
          "verdict": "declined",
          "why": "`./gradlew build` and CI would not run it; with `check` depending on `build-logic`'s `test`, they run it with no workflow change.",
          "source": "plan.md Requirements 5",
          "link": "plan.md#requirements"
        },
        {
          "id": "no-parser-tests",
          "name": "No tests of the parser",
          "verdict": "declined",
          "why": "The parser's rules would be proven only by one-off `-PtestLevel` runs.",
          "source": "plan.md Tests",
          "link": "plan.md#tests"
        },
        {
          "id": "guarded-check-dependency",
          "name": "`check`'s dependency guarded by `gradle.parent == null`, as another of the organization's builds guards it",
          "verdict": "declined",
          "why": "The tests take seconds, a nested build ran them correctly, and the guard would skip them silently whenever another build includes this one.",
          "source": "plan.md Non-goals",
          "link": "plan.md#non-goals"
        }
      ],
      "asBuilt": {
        "state": "deviated",
        "statements": [
          {
            "text": "`generaltools.test-sets` keeps `-PtestLevel` as it was: the same seven sets, failure text and lifecycle line, and the filter on every `AbstractTestTask`; the seven names come from `testLevels`, one internal list in `TestLevels.kt` that the convention and the tests read, and `build-logic`'s build script keeps its own copy, its comment naming that list.",
            "state": "amended"
          },
          {
            "text": "`parseTestLevels(raw, known): Result<List<String>>` is an `internal` function in `TestLevels.kt`.",
            "state": "as-planned"
          },
          {
            "text": "The convention unwraps the `Result` in one place, throwing a `GradleException` at configuration.",
            "state": "as-planned"
          },
          {
            "text": "`ParseTestLevelsTest` holds ten tests in the deterministic set, on JUnit 5: the plan's eight, and two that fix that set names are case-sensitive and that a padded unknown name is reported trimmed.",
            "state": "amended",
            "ref": "final-implementation.md#1-what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#1-what-was-built",
              "heading": "1. What was built",
              "paragraph": "Each file is as `plan.md` gives it, except where section 2 says otherwise. Each file the plan gives whole matches its text line for line at its step's commit, apart from the three test classes that the first and third readings of section 2 change.",
              "hash": "3481a3aa8e91"
            }
          },
          {
            "text": "`check` depends on `:build-logic:test` when `-PtestLevel` is unset, and otherwise on `:build-logic:<set>Test` for each selected set, in the order given, through `buildLogicTestTasks`, whose three tests in the deterministic set fix the mapping; `TestSetPackagesTest`, one test in the integration set, holds every test class of `build-logic` to one set's package, so each runs in its set's task.",
            "state": "deviated"
          }
        ],
        "changes": [
          {
            "what": "`ParseTestLevelsTest` holds ten tests, not eight: one fixes that set names are case-sensitive (`Deterministic` is reported unknown), one that a padded unknown name is reported trimmed.",
            "why": "The plan's eight tests left two rules of `parseTestLevels` open; the new tests record what it already does, so a change to either rule fails a test. `parseTestLevels` itself is unchanged.",
            "when": "Resolution"
          },
          {
            "what": "`check` runs `build-logic`'s tests of the selected sets alone: it depends on `:test` only when `-PtestLevel` is unset, else on each selected set's own task, in place of one dependency on `:test` whenever the deterministic set was selected or none was. `BuildLogicTestTasksTest`, three tests in the deterministic set, fixes the mapping from a selection to the tasks.",
            "why": "Quality Review 1 found build-logic's tests bound to one test set: `-PtestLevel=deterministic` ran all of them and `-PtestLevel=component` none. The revised plan's third step gives each set a task of its own, so a selection runs build-logic's tests of the selected sets and no others, as it does the library's.",
            "when": "Resolution",
            "link": "plan.md#the-builds-own-tests-step-3"
          },
          {
            "what": "`TestSetPackagesTest`, one test in the integration set, checks that every top-level test class of `build-logic` sits in one of the seven sets' packages, reading each class's name from its class file rather than its path, so a class under a wrongly cased set fails it.",
            "why": "Quality Review 2 found no test pinning the test classes to their sets' packages: each set's task passes when it finds no test, so a class outside every set's package would run under `test` alone and in no set's task.",
            "when": "Correction",
            "link": "final-implementation.md#a-test-of-where-the-tests-sit"
          },
          {
            "what": "The seven set names are kept in one list, `testLevels` in `TestLevels.kt`, which the convention, `BuildLogicTestTasksTest` and `TestSetPackagesTest` read, in place of a copy in the convention and one in the tests; the build script keeps its own copy, its comment naming the list. `-PtestLevel` accepts the same names in the same order, and the unknown-set text is unchanged.",
            "why": "Quality Review 2 found the seven set names kept in more than one list. A build script cannot read its own build's sources, so the build script's copy stays.",
            "when": "Correction",
            "link": "final-implementation.md#one-list-of-the-seven-sets"
          }
        ],
        "summary": null
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`generaltools.test-sets` keeps `-PtestLevel` as it behaves today: the same seven sets, failure text, lifecycle line and filter on every test task.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "The conventions. An included build, `build-logic`, brought in by `pluginManagement { includeBuild(\"build-logic\") }` in `settings.gradle.kts`, holds three precompiled script plugins and plain Kotlin beside them: · `generaltools.published-library`: the publishing plugin, `publishToMavenCentral()`, `signAllPublications()` and the shared POM metadata (URL, inception year, licence, developer, SCM); platform-neutral; · `generaltools.kotlin-multiplatform-library`: the Kotlin pins and their derivation, the targets, `explicitApi()`, `abiValidation()`, the `kotlin-stdlib` split, the test dependencies, …",
              "hash": "d119aa25af5c"
            }
          },
          {
            "text": "The parsing becomes `parseTestLevels`, a plain Kotlin function in `build-logic` that returns a `Result`.",
            "ref": "plan.md#failure-paths-mutability-and-visibility",
            "excerpt": {
              "ref": "plan.md#failure-paths-mutability-and-visibility",
              "heading": "Failure paths, mutability and visibility",
              "paragraph": "R-29: an expected failure returns a `Result`, a programmer error throws; the one place a `Result` is unwrapped is the test-set convention.",
              "hash": "6a64b2ffb151"
            }
          },
          {
            "text": "The test-set convention is the one place that unwraps that `Result`, throwing a `GradleException` at configuration.",
            "ref": "plan.md#failure-paths-mutability-and-visibility",
            "excerpt": {
              "ref": "plan.md#failure-paths-mutability-and-visibility",
              "heading": "Failure paths, mutability and visibility",
              "paragraph": "R-29: an expected failure returns a `Result`, a programmer error throws; the one place a `Result` is unwrapped is the test-set convention.",
              "hash": "6a64b2ffb151"
            }
          },
          {
            "text": "`ParseTestLevelsTest`, in the deterministic set, holds the parser's rules in eight tests on JUnit 5.",
            "ref": "plan.md#tests",
            "excerpt": {
              "ref": "plan.md#tests",
              "heading": "Tests",
              "paragraph": "Step 1 adds eight tests. Step 3 brings `build-logic`'s tests to twenty-six: six component, seven integration and thirteen deterministic. Nothing is added to the library's test sets: nothing observable in the library changes, so no test of its behaviour can fail today and pass after, and a harness that runs builds of the conventions is a non-goal (the publication comparison is the proof of the published shape). The red of step 1's tests is read two ways: before step 1 `:build-logic:test` does not exist (`project 'build-logic' not found`, read in the before-state of the proof), and a probe that …",
              "hash": "75161ebfc7eb"
            }
          },
          {
            "text": "The module's `check` depends on `build-logic`'s `test` whenever `-PtestLevel` is unset or selects the deterministic set, so `./gradlew build` and CI run the parser tests.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "The conventions. An included build, `build-logic`, brought in by `pluginManagement { includeBuild(\"build-logic\") }` in `settings.gradle.kts`, holds three precompiled script plugins and plain Kotlin beside them: · `generaltools.published-library`: the publishing plugin, `publishToMavenCentral()`, `signAllPublications()` and the shared POM metadata (URL, inception year, licence, developer, SCM); platform-neutral; · `generaltools.kotlin-multiplatform-library`: the Kotlin pins and their derivation, the targets, `explicitApi()`, `abiValidation()`, the `kotlin-stdlib` split, the test dependencies, …",
              "hash": "d119aa25af5c"
            }
          }
        ],
        "defense": "The `-PtestLevel` block moves unchanged into a convention of its own, which each library convention applies. Its parsing becomes a plain function with tests of its own, and `check` runs them, so the build and CI exercise the parser with no workflow change.",
        "steps": [
          {
            "id": "build-logic",
            "what": "Move the parsing into `parseTestLevels`, which returns a `Result`, and add `ParseTestLevelsTest` with its eight tests.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/TestLevels.kt",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/generaltools/build/ParseTestLevelsTest.kt"
            ],
            "check": "Check B: red before step 1, then eight tests passing; removing `.distinct()` fails three of them",
            "link": "plan.md#build-logicsrcmainkotlincomspartanlabsgeneraltoolsbuildtestlevelskt-new"
          },
          {
            "id": "plugins",
            "what": "Write `generaltools.test-sets`: the property, its lifecycle line, the filter on every test task, and `check`'s dependency on `:build-logic:test` whenever the deterministic set is selected or none is.",
            "files": [
              "build-logic/src/main/kotlin/generaltools.test-sets.gradle.kts"
            ],
            "check": "Checks G to J: the selection runs 19, 18 and 18 tests, the failure text is unchanged, the task graph holds the dependency, and a failing parser test fails `check`",
            "link": "plan.md#build-logicsrcmainkotlingeneraltoolstest-setsgradlekts-new"
          }
        ],
        "tests": [
          "deterministic: `ParseTestLevelsTest`, eight tests of `parseTestLevels` on JUnit 5, in `build-logic`"
        ],
        "risks": [
          "A `-PtestLevel` run that leaves out the deterministic set leaves the parser tests out of `check`",
          "Whether `-PtestLevel` reaches `build-logic`'s own `test` is inferred, not observed; it would select the same tests either way"
        ],
        "source": "plan.md Requirements 4-5, Tests, Failure paths",
        "link": "plan.md#tests"
      }
    },
    {
      "id": "catalog-in-conventions",
      "group": "Code",
      "name": "The catalog as the conventions read it",
      "where": "build-logic/settings.gradle.kts, build-logic/build.gradle.kts",
      "system": "version-catalog",
      "gap": {
        "kind": "missing",
        "summary": "Only the root script reads the version catalog, through the generated `libs` accessors. A precompiled script plugin cannot use those accessors, and nothing turns the catalog's plugin aliases into dependencies of a `build-logic` build.",
        "evidence": [
          "`build.gradle.kts:16-17`, `:72-89` — the plugin aliases and the library entries, read through the generated accessors in the root script only",
          "`gradle/libs.versions.toml:26-28` — the two plugin aliases"
        ],
        "source": "../research/build-logic-and-version-catalog.md §3.2",
        "link": "../research/build-logic-and-version-catalog.md#32-the-catalog-and-build-logic-consensus--practice"
      },
      "options": [
        {
          "id": "string-api-helper",
          "name": "`build-logic` imports `../gradle/libs.versions.toml`, turns its plugin aliases into its own dependencies, and its conventions read entries through the catalog's string API behind one small helper that names a missing alias",
          "verdict": "accepted",
          "why": "Each plugin version exists once, so the root script's aliases cannot disagree with `build-logic`, and a missing alias fails with its name.",
          "source": "../architecture.md S11",
          "link": "../architecture.md#s11-version-catalog"
        },
        {
          "id": "typed-accessors",
          "name": "Typed catalog accessors inside the convention plugins, through the generated class or a third-party plugin",
          "verdict": "declined",
          "why": "The first relies on an internal generated class and on one catalog name; the second puts a young plugin in the build path to save a handful of string lookups.",
          "wins": "If Gradle made the accessors available to precompiled script plugins.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "`build-logic`'s settings import `gradle/libs.versions.toml` as its own catalog, `libs`.",
            "state": "as-planned"
          },
          {
            "text": "`build-logic`'s build script turns the `kotlin-multiplatform`, `vanniktech-maven-publish` and `dokka` plugin aliases into its dependencies through one `marker()` helper, so each plugin version is written once, in the catalog.",
            "state": "as-planned"
          },
          {
            "text": "The conventions read `kotlin-floor`, `kotlin-stdlib-floor` and `logback-classic` through `Catalog`, whose failure names the missing alias and the catalog file; `CatalogTest`, six component tests against MockK mocks, fixes a hit and a miss of each kind with the exact failure text, and a project without the catalog `libs`.",
            "state": "amended"
          },
          {
            "text": "`build.gradle.kts` still reads the catalog through the generated `libs` accessors.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "The catalog gains `mockk` as a version and a library, a test dependency of `build-logic` alone, and `CatalogTest`, six component tests on MockK mocks of `VersionCatalog`, `VersionConstraint`, `VersionCatalogsExtension` and `Project`, fixes `Catalog` and `Project.catalog`: each lookup's hit and miss with the exact failure text, and a project without the catalog `libs`.",
            "why": "Quality Review 1 found no test reaching the catalog helper's miss branches. A hand-written fake is not used, because the library lookup returns a Gradle `Provider`, which plugin authors are not meant to implement.",
            "when": "Resolution",
            "link": "plan.md#the-builds-own-tests-step-3"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`build-logic` imports `gradle/libs.versions.toml` as its own catalog, `libs`.",
            "ref": "plan.md#the-layout",
            "excerpt": {
              "ref": "plan.md#the-layout",
              "heading": "The layout",
              "paragraph": "The three conventions are precompiled script plugins with no `package` declaration, so each plugin's id is its file name less `.gradle.kts`. The plain Kotlin sits in `com.spartanlabs.generaltools.build`, and each test package mirrors it below `com.spartanlabs` as `com.spartanlabs.testing.<set>.generaltools.build`, for the set its tests are in.",
              "hash": "2d83b10e5735"
            }
          },
          {
            "text": "`build-logic`'s build script turns the catalog's plugin aliases into its dependencies, so each plugin version is written once.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "The conventions. An included build, `build-logic`, brought in by `pluginManagement { includeBuild(\"build-logic\") }` in `settings.gradle.kts`, holds three precompiled script plugins and plain Kotlin beside them: · `generaltools.published-library`: the publishing plugin, `publishToMavenCentral()`, `signAllPublications()` and the shared POM metadata (URL, inception year, licence, developer, SCM); platform-neutral; · `generaltools.kotlin-multiplatform-library`: the Kotlin pins and their derivation, the targets, `explicitApi()`, `abiValidation()`, the `kotlin-stdlib` split, the test dependencies, …",
              "hash": "d119aa25af5c"
            }
          },
          {
            "text": "The conventions read catalog entries through the string API behind one helper, `Catalog`, which names a missing alias in its failure.",
            "ref": "plan.md#failure-paths-mutability-and-visibility",
            "excerpt": {
              "ref": "plan.md#failure-paths-mutability-and-visibility",
              "heading": "Failure paths, mutability and visibility",
              "paragraph": "R-29: an expected failure returns a `Result`, a programmer error throws; the one place a `Result` is unwrapped is the test-set convention.",
              "hash": "6a64b2ffb151"
            }
          },
          {
            "text": "The module's script keeps reading the catalog through the generated `libs` accessors.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "The conventions. An included build, `build-logic`, brought in by `pluginManagement { includeBuild(\"build-logic\") }` in `settings.gradle.kts`, holds three precompiled script plugins and plain Kotlin beside them: · `generaltools.published-library`: the publishing plugin, `publishToMavenCentral()`, `signAllPublications()` and the shared POM metadata (URL, inception year, licence, developer, SCM); platform-neutral; · `generaltools.kotlin-multiplatform-library`: the Kotlin pins and their derivation, the targets, `explicitApi()`, `abiValidation()`, the `kotlin-stdlib` split, the test dependencies, …",
              "hash": "d119aa25af5c"
            }
          }
        ],
        "defense": "The catalog stays the one place each version is written: `build-logic` imports it as its own, turns its plugin aliases into dependencies, and the conventions reach it through one helper that names a missing alias.",
        "steps": [
          {
            "id": "catalog",
            "what": "Add the JUnit version and its three libraries to the catalog, and bring its header up to date with its three readers.",
            "files": [
              "gradle/libs.versions.toml"
            ],
            "check": "Check A: the literal scan prints only the toolchain resolver's line",
            "link": "plan.md#gradlelibsversionstoml"
          },
          {
            "id": "build-logic",
            "what": "Import the catalog in `build-logic`'s settings, add the plugin markers to its build script, and add the `Catalog` helper.",
            "files": [
              "build-logic/settings.gradle.kts",
              "build-logic/build.gradle.kts",
              "build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/Catalog.kt"
            ],
            "check": "Check C: the resolved graph is unchanged",
            "link": "plan.md#build-logicsrcmainkotlincomspartanlabsgeneraltoolsbuildcatalogkt-new"
          }
        ],
        "tests": [
          "none in a named test set: the literal scan and the graph comparison prove the reads, and a missing alias fails configuration with its name"
        ],
        "risks": [
          "Renaming a catalog entry touches each reader: the conventions, `build-logic`'s build script and the module script",
          "The generated accessors do not reach precompiled script plugins, so the conventions read the catalog through its string API"
        ],
        "source": "plan.md Requirements 6, The layout, Failure paths",
        "link": "plan.md#build-logicsrcmainkotlincomspartanlabsgeneraltoolsbuildcatalogkt-new"
      }
    },
    {
      "id": "group-and-version",
      "group": "Code",
      "name": "The group and the project version",
      "where": "build.gradle.kts:20-21, gradle.properties",
      "system": "gradle-build",
      "gap": {
        "kind": "debt",
        "summary": "The group and the project's version are set in the module's script. A second module would have to repeat them, and `gradle.properties` holds only the code style.",
        "evidence": [
          "`build.gradle.kts:20-21` — `group = \"io.github.spartanlaboratories\"` and `version = \"3.0.0\"`",
          "`gradle.properties:1` — `kotlin.code.style=official`, its one line"
        ],
        "source": "../architecture.md §8.2",
        "link": "../architecture.md#82-adoption-verdicts"
      },
      "options": [
        {
          "id": "gradle-properties",
          "name": "`gradle.properties`, where every module reads them",
          "verdict": "accepted",
          "why": "The modules are one library with one version, so the group and the version are written once, beside Dokka's plugin mode.",
          "source": "../architecture.md §8.2",
          "link": "../architecture.md#82-adoption-verdicts"
        },
        {
          "id": "catalog-entry",
          "name": "An entry in the version catalog",
          "verdict": "declined",
          "why": "The catalog holds the versions of the build's dependencies and plugins; the project's own version is not one of them.",
          "source": "../architecture.md S11",
          "link": "../architecture.md#s11-version-catalog"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`group` and `version` are in `gradle.properties`, and the module's script reads them through `project.group` and `project.version`.",
            "state": "as-planned"
          },
          {
            "text": "The version is still the unreleased `3.0.0`.",
            "state": "as-planned"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The group and the version move from the module's script to `gradle.properties`, where every module reads them.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "The conventions. An included build, `build-logic`, brought in by `pluginManagement { includeBuild(\"build-logic\") }` in `settings.gradle.kts`, holds three precompiled script plugins and plain Kotlin beside them: · `generaltools.published-library`: the publishing plugin, `publishToMavenCentral()`, `signAllPublications()` and the shared POM metadata (URL, inception year, licence, developer, SCM); platform-neutral; · `generaltools.kotlin-multiplatform-library`: the Kotlin pins and their derivation, the targets, `explicitApi()`, `abiValidation()`, the `kotlin-stdlib` split, the test dependencies, …",
              "hash": "d119aa25af5c"
            }
          },
          {
            "text": "The version stays the unreleased `3.0.0`.",
            "ref": "plan.md#version-control",
            "excerpt": {
              "ref": "plan.md#version-control",
              "heading": "Version control",
              "paragraph": "Branch: `feat/issue-25-convention-plugins`, already cut from `feat/issue-7-kotlin-multiplatform`. One pull request targets that integration branch, not `master`. · Commits, in order, one per step. Each is made from the tree its check leaves, so each commit is a state that was built and checked. Steps 1 and 2 share eight files (the catalog, `gradle.properties`, `README.md`, `CHANGELOG.md`, `build-logic/build.gradle.kts`, `GeneralToolsBuild.kt` and both edited conventions), so the step-1 commit is made before step 2's first edit; it cannot be cut out of the finished tree afterwards. Steps 2 and …",
              "hash": "ae2ff40c6ff9"
            }
          }
        ],
        "defense": "Two lines move from the module's script to `gradle.properties`, so every module of the later split reads one group and one version; the POMs stay byte-identical.",
        "steps": [
          {
            "id": "module",
            "what": "Move `group` and `version` into `gradle.properties`.",
            "files": [
              "gradle.properties",
              "build.gradle.kts"
            ],
            "check": "Check D: every POM and module file is byte-identical, the version included",
            "link": "plan.md#gradleproperties"
          }
        ],
        "tests": [
          "none: check D proves the move"
        ],
        "risks": [
          "The version is set in `gradle.properties` from here on; the README's Releasing step 1 says so"
        ],
        "source": "plan.md Requirements 2, gradle.properties",
        "link": "plan.md#gradleproperties"
      }
    },
    {
      "id": "javadoc-jars",
      "group": "Code",
      "name": "The javadoc jars",
      "where": "build.gradle.kts:127",
      "system": "api-reference-jars",
      "gap": {
        "kind": "missing",
        "summary": "Every published javadoc jar is empty. The platform line asks for an empty one and the build applies no Dokka, so the API reference ships in no artifact.",
        "evidence": [
          "`build.gradle.kts:127` — `KotlinMultiplatform(javadocJar = JavadocJar.Empty(), ...)`",
          "`gradle/libs.versions.toml:5-28` — no Dokka version and no Dokka plugin alias"
        ],
        "source": "../architecture.md §3.1",
        "link": "../architecture.md#31-this-repository-at-the-baseline"
      },
      "options": [
        {
          "id": "dokka-v2",
          "name": "Dokka 2 in V2 mode, applied by the publishing convention with `failOnWarning`; the library convention names the Dokka publication task as the source of its javadoc jar",
          "verdict": "accepted",
          "why": "Each of the module's four publications then carries the same Dokka pages, with the pages of every target, and a broken KDoc link fails the task that builds them. Only the javadoc jars change, from empty to Dokka pages.",
          "source": "../architecture.md S15",
          "link": "../architecture.md#s15-api-reference-jars"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "The publishing convention applies Dokka 2.3.0, the catalog's `dokka` entry, in the V2 mode that `gradle.properties` sets.",
            "state": "as-planned"
          },
          {
            "text": "Every Dokka publication sets `failOnWarning`: a throwaway KDoc link to a missing type failed `dokkaGeneratePublicationHtml` with two warnings naming it, and the task passed again once the link was removed.",
            "state": "as-planned"
          },
          {
            "text": "The multiplatform-library convention names `GeneralToolsBuild.DOKKA_PUBLICATION_TASK` as the javadoc jar's source, and the four javadoc jars hold one identical listing of 185 pages: the index, the three package pages and the pages of `Color`, `Point`, `Rectangle`, `TwoDoubles` and `AxisAlignedBox`.",
            "state": "as-planned"
          },
          {
            "text": "Dokka stays out of `check`: `./gradlew build` ran no Dokka task.",
            "state": "as-planned"
          },
          {
            "text": "Dokka's first run reported no warning, so no KDoc needed correcting and no commit of its own was made.",
            "state": "as-planned"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The publishing convention applies Dokka 2.3.0, in the V2 mode that `gradle.properties` sets.",
            "ref": "plan.md#the-two-steps",
            "excerpt": {
              "ref": "plan.md#the-two-steps",
              "heading": "The two steps",
              "paragraph": "Step 1, the conventions. The catalog gains the JUnit entries and its header is brought up to date. `build-logic` is added with the constants (the Java floor), the catalog helper, the parser, its test class and the three conventions in their step-1 form. The module script shrinks to its own lines; the group and the version move to `gradle.properties`; `settings.gradle.kts` includes the build. The javadoc jars are still empty (`JavadocJar.Empty()`), so the comparison shows no published file differing. · Step 2, the API reference. The catalog gains `dokka`. `gradle.properties` gets Dokka's mode. …",
              "hash": "a0c041b9f454"
            }
          },
          {
            "text": "Every Dokka publication fails on a warning, a broken KDoc link among them.",
            "ref": "plan.md#composition",
            "excerpt": {
              "ref": "plan.md#composition",
              "heading": "Composition",
              "paragraph": "The Kotlin plugin is applied before the publishing plugin because `configure(KotlinMultiplatform(...))` checks the Kotlin plugin at call time, which is also why the call sits in the multiplatform convention and not in the platform-neutral publishing one.",
              "hash": "3355b1ab0e4e"
            }
          },
          {
            "text": "The multiplatform-library convention names Dokka's publication task, `GeneralToolsBuild.DOKKA_PUBLICATION_TASK`, as the source of the javadoc jar of each of the four publications.",
            "ref": "plan.md#step-2",
            "excerpt": {
              "ref": "plan.md#step-2",
              "heading": "Step 2",
              "paragraph": "",
              "hash": "4c49bd93d832"
            }
          },
          {
            "text": "Dokka stays out of `check`, so neither `./gradlew build` nor CI runs it.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "The conventions. An included build, `build-logic`, brought in by `pluginManagement { includeBuild(\"build-logic\") }` in `settings.gradle.kts`, holds three precompiled script plugins and plain Kotlin beside them: · `generaltools.published-library`: the publishing plugin, `publishToMavenCentral()`, `signAllPublications()` and the shared POM metadata (URL, inception year, licence, developer, SCM); platform-neutral; · `generaltools.kotlin-multiplatform-library`: the Kotlin pins and their derivation, the targets, `explicitApi()`, `abiValidation()`, the `kotlin-stdlib` split, the test dependencies, …",
              "hash": "d119aa25af5c"
            }
          },
          {
            "text": "KDoc that Dokka reports is corrected, comment-only, in a commit of its own before the javadoc jars switch to Dokka.",
            "ref": "plan.md#version-control",
            "excerpt": {
              "ref": "plan.md#version-control",
              "heading": "Version control",
              "paragraph": "Branch: `feat/issue-25-convention-plugins`, already cut from `feat/issue-7-kotlin-multiplatform`. One pull request targets that integration branch, not `master`. · Commits, in order, one per step. Each is made from the tree its check leaves, so each commit is a state that was built and checked. Steps 1 and 2 share eight files (the catalog, `gradle.properties`, `README.md`, `CHANGELOG.md`, `build-logic/build.gradle.kts`, `GeneralToolsBuild.kt` and both edited conventions), so the step-1 commit is made before step 2's first edit; it cannot be cut out of the finished tree afterwards. Steps 2 and …",
              "hash": "ae2ff40c6ff9"
            }
          }
        ],
        "defense": "The four empty javadoc jars become Dokka's pages, generated under `failOnWarning`. The order of work applies Dokka with the jars still empty, corrects any KDoc it reports and only then switches the jars, so the comparison shows the switch changing the javadoc jars alone.",
        "steps": [
          {
            "id": "dokka-wiring",
            "what": "Add the `dokka` version and plugin alias, Dokka's V2 mode in `gradle.properties`, the marker, and Dokka with `failOnWarning` in the publishing convention, the jars still empty.",
            "files": [
              "gradle/libs.versions.toml",
              "gradle.properties",
              "build-logic/build.gradle.kts",
              "build-logic/src/main/kotlin/generaltools.published-library.gradle.kts",
              "build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/GeneralToolsBuild.kt"
            ],
            "check": "`dokkaGeneratePublicationHtml` passes under `failOnWarning`; check W: a broken link fails it",
            "link": "plan.md#step-2-the-api-reference"
          },
          {
            "id": "kdoc-corrections",
            "what": "Correct any KDoc warning the first run reports, comment-only, in a commit of its own.",
            "files": [
              "src/"
            ],
            "check": "Only comment lines change, and the API dumps stay",
            "link": "plan.md#kdoc-of-the-library-only-if-dokka-reports-warnings"
          },
          {
            "id": "javadoc-jars",
            "what": "Name Dokka's publication task, `GeneralToolsBuild.DOKKA_PUBLICATION_TASK`, as the javadoc jar's source in the multiplatform convention.",
            "files": [
              "build-logic/src/main/kotlin/generaltools.kotlin-multiplatform-library.gradle.kts"
            ],
            "check": "Checks D2 and J2: no POM or module file changes, and the four jars hold one identical listing of Dokka's pages",
            "link": "plan.md#build-logicsrcmainkotlingeneraltoolskotlin-multiplatform-librarygradlekts"
          }
        ],
        "tests": [
          "none in a named test set: Dokka is no part of `check`, and checks W, D2 and J2 prove the jars"
        ],
        "risks": [
          "Dokka is assumed to find the Kotlin plugin when both load from `build-logic` into one project; if not, the pages check fails and the step stops",
          "From here on a broken KDoc link fails every task that builds a javadoc jar, which CI does not run until #19",
          "The first run reads the KDoc `jvm-logging` (#20) added; any correction is comment-only"
        ],
        "source": "plan.md Requirements 7, The two steps, Assumptions 1 and 5",
        "link": "plan.md#the-two-steps"
      }
    },
    {
      "id": "rehearsal-repository",
      "group": "Code",
      "name": "The rehearsal repository",
      "where": "build-logic/ (the publishing convention)",
      "system": "publication-proof-and-release-set",
      "gap": {
        "kind": "missing",
        "summary": "The build can publish only to Maven Central. No repository exists to publish the signed set to before an upload, so the published files are first seen after they are uploaded.",
        "evidence": [
          "`build.gradle.kts:123` — `publishToMavenCentral()`, the one repository",
          "`README.md:119-125` — the release checks the files against the bundle staged in the Central Portal, after the upload"
        ],
        "source": "../architecture.md S16",
        "link": "../architecture.md#s16-publication-proof-and-release-set"
      },
      "options": [
        {
          "id": "file-repository",
          "name": "A file repository under the root project's build directory, defined by the publishing convention for every module; one root invocation publishes the whole signed set to it, in Maven layout",
          "verdict": "accepted",
          "why": "The release's rehearsal then reads the real files before anything is uploaded. The release set and the component-set assertion that read it arrive with the module split.",
          "source": "../architecture.md S16",
          "link": "../architecture.md#s16-publication-proof-and-release-set"
        },
        {
          "id": "accumulating-repository",
          "name": "A repository that accumulates, reset only by `./gradlew clean`, the documented rehearsal starting with `clean`",
          "verdict": "declined",
          "why": "A rehearsal would hold earlier runs' publications beside its own; emptied first, it holds only the publications of its own invocation.",
          "source": "plan.md Rehearsal.kt",
          "link": "plan.md#build-logicsrcmainkotlincomspartanlabsgeneraltoolsbuildrehearsalkt-new"
        },
        {
          "id": "versions-side-by-side",
          "name": "A repository that keeps each version side by side",
          "verdict": "declined",
          "why": "Earlier versions' publications would stay beside the one rehearsed; emptied first, a rehearsal holds only the publications of its own invocation.",
          "source": "plan.md Rehearsal.kt",
          "link": "plan.md#build-logicsrcmainkotlincomspartanlabsgeneraltoolsbuildrehearsalkt-new"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "The publishing convention defines the file repository `rehearsal` at `build/rehearsal-repo` under the root project.",
            "state": "as-planned"
          },
          {
            "text": "Every file the rehearsal wrote is signed: none of the four components' files was found without its signature.",
            "state": "as-planned"
          },
          {
            "text": "One `deleteRehearsalRepository` task, registered once on the root project, runs ahead of all four publish-to-rehearsal tasks, and a second rehearsal removed a planted file and wrote the four components again; `SharedRehearsalCleanupTest`'s five integration tests, on `ProjectBuilder` projects with no keyring, hold the build to one cleanup task on the root project for every project that asks, the root project itself included, as in this build, deleting the rehearsal directory alone, and rejecting a task of another type under its name.",
            "state": "amended"
          },
          {
            "text": "The tasks that publish to the repository are selected by their name's `ToRehearsalRepository` ending; `RehearsalWiringTest`'s four tests fix the cleanup ahead of every such task in both child projects and of none that publishes to Maven Central, and, on a single-project root that applies the convention as this build's root does, the repository at its own `build/rehearsal-repo` and its publish-to-rehearsal task after the cleanup.",
            "state": "amended"
          },
          {
            "text": "`publishAllPublicationsToRehearsalRepository` has no Maven Central task in its dry run and wrote exactly `GeneralTools`, `GeneralTools-jvm`, `GeneralTools-js` and `GeneralTools-wasm-js`, each with its POM, module file, main artifact, sources and javadoc jars, each POM and module file identical to the generated one.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "`SharedRehearsalCleanupTest` (four tests) and `RehearsalWiringTest` (three) test the shared cleanup task, the rehearsal directory and the publishing convention's rehearsal wiring in the integration set, on a root and two child projects built by `ProjectBuilder`: no task runs, nothing is published and no keyring is read.",
            "why": "Quality Review 1 found no test reaching the shared cleanup task's reuse branch, which keeps the rehearsal to one cleanup task when several modules publish into it.",
            "when": "Resolution",
            "link": "plan.md#the-builds-own-tests-step-3"
          },
          {
            "what": "`SharedRehearsalCleanupTest` gains a fifth test and `RehearsalWiringTest` a fourth, for a root project that publishes: the root asks for the cleanup first and a child's call returns the same task, and the convention applied to a single-project root writes to its own `build/rehearsal-repo`, its publish-to-rehearsal task depending on the cleanup.",
            "why": "Quality Review 2 found the rehearsal tests reaching child projects only, while this build applies the publishing convention to its root project, where the root project is the project itself.",
            "when": "Correction",
            "link": "final-implementation.md#the-rehearsal-tests-on-a-root-project-that-publishes"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The publishing convention defines a file repository named `rehearsal` at `build/rehearsal-repo` under the root project.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "The conventions. An included build, `build-logic`, brought in by `pluginManagement { includeBuild(\"build-logic\") }` in `settings.gradle.kts`, holds three precompiled script plugins and plain Kotlin beside them: · `generaltools.published-library`: the publishing plugin, `publishToMavenCentral()`, `signAllPublications()` and the shared POM metadata (URL, inception year, licence, developer, SCM); platform-neutral; · `generaltools.kotlin-multiplatform-library`: the Kotlin pins and their derivation, the targets, `explicitApi()`, `abiValidation()`, the `kotlin-stdlib` split, the test dependencies, …",
              "hash": "d119aa25af5c"
            }
          },
          {
            "text": "Every publication written to the rehearsal repository is signed.",
            "ref": "plan.md#risks--edge-cases",
            "excerpt": {
              "ref": "plan.md#risks--edge-cases",
              "heading": "Risks & edge cases",
              "paragraph": "Breaking changes. None for a consumer: step 1 publishes identical files, step 2 changes four javadoc jars, step 3 publishes nothing new. For the maintainer: `./gradlew build` now compiles `build-logic` and runs its tests, a minute or two on a cold cache; the version is set in `gradle.properties`, not the script (the README says so); from step 3 a selection by `-PtestLevel` runs `build-logic`'s tests of the selected sets too, which take seconds. · A renamed `build-logic`. `gradle.includedBuild(\"build-logic\")` throws `UnknownDomainObjectException` at configuration if the included build's name …",
              "hash": "0422047a01d1"
            }
          },
          {
            "text": "One shared task, `deleteRehearsalRepository`, registered once on the root project, empties the repository at the start of every invocation that publishes to it.",
            "ref": "plan.md#requirements",
            "excerpt": {
              "ref": "plan.md#requirements",
              "heading": "Requirements",
              "paragraph": "The conventions. An included build, `build-logic`, brought in by `pluginManagement { includeBuild(\"build-logic\") }` in `settings.gradle.kts`, holds three precompiled script plugins and plain Kotlin beside them: · `generaltools.published-library`: the publishing plugin, `publishToMavenCentral()`, `signAllPublications()` and the shared POM metadata (URL, inception year, licence, developer, SCM); platform-neutral; · `generaltools.kotlin-multiplatform-library`: the Kotlin pins and their derivation, the targets, `explicitApi()`, `abiValidation()`, the `kotlin-stdlib` split, the test dependencies, …",
              "hash": "d119aa25af5c"
            }
          },
          {
            "text": "The tasks that publish to the rehearsal repository are selected by name, because the publishing plugin sets a task's repository only after container-wide actions have run.",
            "ref": "plan.md#facts-about-the-build-the-plan-relies-on",
            "excerpt": {
              "ref": "plan.md#facts-about-the-build-the-plan-relies-on",
              "heading": "Facts about the build the plan relies on",
              "paragraph": "Test counts at the baseline: `jvmTest` 406, `jsNodeTest` 354, `wasmJsNodeTest` 354. `src/commonTest` holds 336 component, 11 deterministic and 7 e2e tests; `src/jvmTest` adds 3 component, 46 integration, 1 deterministic and 2 nonfunctional. So `-PtestLevel=deterministic,e2e` runs 19, 18 and 18. These are facts of the baseline: no baseline test run is planned (R-1025). · `build --dry-run` runs no javadoc-jar or sources-jar task. The empty jars come from `jvmEmptyJavadocJar`, `jsEmptyJavadocJar`, `wasmJsEmptyJavadocJar` and `kotlinMultiplatformEmptyJavadocJar` (listed by `./gradlew tasks …",
              "hash": "15f0f1081a12"
            }
          },
          {
            "text": "`publishAllPublicationsToRehearsalRepository` writes the signed set and uploads nothing.",
            "ref": "plan.md#readme-step-2",
            "excerpt": {
              "ref": "plan.md#readme-step-2",
              "heading": "README, step 2",
              "paragraph": "The sentence on the paragraph from step 1 grows, and a paragraph with a command block follows it:",
              "hash": "23f103248988"
            }
          }
        ],
        "defense": "A signed file repository under the root project's build directory, emptied by one shared task at the start of every invocation that publishes to it, lets a release be rehearsed on the real files with nothing uploaded.",
        "steps": [
          {
            "id": "rehearsal",
            "what": "Add the rehearsal constants and `Rehearsal.kt`, with the directory and the one shared cleanup task, and the publishing convention's repository, whose publish tasks, selected by name, depend on the cleanup.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/GeneralToolsBuild.kt",
              "build-logic/src/main/kotlin/com/spartanlabs/generaltools/build/Rehearsal.kt",
              "build-logic/src/main/kotlin/generaltools.published-library.gradle.kts"
            ],
            "check": "Checks R and X: the dry run names no Maven Central task and orders the cleanup first; the four components arrive signed; a planted file is gone after a second run",
            "link": "plan.md#build-logicsrcmainkotlincomspartanlabsgeneraltoolsbuildrehearsalkt-new"
          }
        ],
        "tests": [
          "none in a named test set: the signed rehearsal needs the maintainer's keys and runs by hand, checks R and X"
        ],
        "risks": [
          "The lifecycle `publish` also publishes to the rehearsal repository and still uploads to Maven Central, so the rehearsal task is named in full",
          "The rehearsal cannot run in CI or without the maintainer's signing keys; `checkSigningConfiguration` is the first diagnostic",
          "A cleanup task per module would empty the directory while another module's publications were in it, so the module split keeps the one shared task"
        ],
        "source": "plan.md Requirements 8, Rehearsal.kt, Risks",
        "link": "plan.md#risks--edge-cases"
      }
    },
    {
      "id": "publication-comparison",
      "group": "Tests",
      "name": "The proof of each step",
      "where": "the generated POM and module files of every publication",
      "system": "publication-proof-and-release-set",
      "gap": {
        "kind": "risk",
        "summary": "A change to the build can change a published file with every test still green. The tests test the library's behaviour, and CI runs `./gradlew build`, which generates no publication and runs no Dokka.",
        "evidence": [
          "`.github/workflows/Build.yml:19-20` — `./gradlew build`, its one build step",
          "`src/commonTest/`, `src/jvmTest/` — no test reads a build script or a generated publication file"
        ],
        "source": "../research/build-logic-and-version-catalog.md §6.6",
        "link": "../research/build-logic-and-version-catalog.md#66-proving-each-step-unchanged-decision-6"
      },
      "options": [
        {
          "id": "two-comparisons",
          "name": "Two publication comparisons, one per step, built at one checkout path: after the conventions every POM and module file byte-identical, jar and klib hashes included; after Dokka only the javadoc jars differ",
          "verdict": "accepted",
          "why": "Each step leaves the publication files identical or changes exactly one thing in them, which a byte comparison shows. A klib records absolute source paths, so both sides are built at one path, in sequence.",
          "source": "../architecture.md §11.2",
          "link": "../architecture.md#112-remaining-units-and-landing-order"
        },
        {
          "id": "testkit-checks",
          "name": "TestKit-driven checks of the convention plugins",
          "verdict": "declined",
          "why": "They are far heavier than a build of this size needs, and the publication comparison covers what they would check.",
          "source": "../research/build-logic-and-version-catalog.md §6.6",
          "link": "../research/build-logic-and-version-catalog.md#66-proving-each-step-unchanged-decision-6"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "Step 1's proof found the eight generated POM and module files of the four publications byte-identical to the baseline's, and with them the jar and klib digests the module files record.",
            "state": "as-planned"
          },
          {
            "text": "Step 2's proof found the eight files byte-identical to the before-state taken with Dokka applied and the jars still empty, while the four javadoc jars went from empty to Dokka's 185 pages: the only published files that changed.",
            "state": "as-planned"
          },
          {
            "text": "Each comparison was built on both sides in the one checkout.",
            "state": "as-planned"
          },
          {
            "text": "The resolved graph was unchanged by step 1 and by step 2's switch, step 2 adding only Dokka's 12 configurations against step 1, and `checkKotlinAbi` passed after each step with `api/` and `kotlin-js-store/` unchanged.",
            "state": "as-planned"
          },
          {
            "text": "No TestKit harness was added: `build-logic`'s six test classes run on Gradle's project model (`ProjectBuilder`), on MockK mocks and on the compiled test classes, with no build run, and step 3's proof ran each test set's task and counted it, broke each tested helper and saw its tests fail, read the tasks `check` runs for each selection, stored and reused the configuration cache, and ran the build with its 406 JVM, 354 JS and 354 Wasm tests and `build-logic`'s 26; after Quality Review 2's fixes `build-logic`'s 29 tests and the full build passed.",
            "state": "amended"
          }
        ],
        "changes": [
          {
            "what": "The proof gains a third part, step 3's, for the build's own tests: each set's task run and counted, a break in the catalog helper, the shared cleanup and the rehearsal wiring each seen to fail its tests, the tasks `check` runs for each selection, the configuration cache, and the build. The publication comparison stays the proof of the published shape.",
            "why": "Quality Review 1 found the catalog helper's miss branches and the shared cleanup task's reuse branch untested and `build-logic`'s tests bound to one test set; the revised plan's third step adds their tests, on Gradle's project model rather than a TestKit harness, and the proof that they run by set and fail when the code breaks.",
            "when": "Resolution",
            "link": "plan.md#step-3-the-builds-own-tests"
          },
          {
            "what": "The test plan names `./gradlew :build-logic:test` as the change's pre-commit check, records the configuration cache stored and reused on the cleanup and Dokka tasks (check K2), and lists the maintainer's test-set selection among the proofs made by hand (checks B3, I3 and J3).",
            "why": "Quality Review 2 found the test plan silent on all three.",
            "when": "Correction",
            "link": "plan.md#what-cannot-be-automated"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Step 1 is proven by comparing every generated POM and Gradle module file with the baseline's, byte for byte, jar and klib digests included.",
            "ref": "plan.md#step-1-the-conventions",
            "excerpt": {
              "ref": "plan.md#step-1-the-conventions",
              "heading": "Step 1: the conventions",
              "paragraph": "Before the first edit (step `before-state`; the tree is the baseline, and `git status --porcelain` lists only this folder's planning documents and the generated board files):",
              "hash": "aa404d8ed66b"
            }
          },
          {
            "text": "Step 2 is proven by the same comparison, with the four javadoc jars the only published files that change.",
            "ref": "plan.md#step-2-the-api-reference",
            "excerpt": {
              "ref": "plan.md#step-2-the-api-reference",
              "heading": "Step 2: the API reference",
              "paragraph": "Starting from the step-1 commit (Version control), in the same checkout, with no change to the build files left uncommitted.",
              "hash": "f7c14f155c05"
            }
          },
          {
            "text": "Both sides of each comparison are built in one checkout, because a klib records absolute source paths.",
            "ref": "plan.md#the-proof",
            "excerpt": {
              "ref": "plan.md#the-proof",
              "heading": "The proof",
              "paragraph": "Run every command from the repository root, on one machine, in one checkout, in sequence. A klib records absolute source paths, so two checkouts give different klib digests in the module files. `$S` is a directory outside the repository (`S=<scratch>`). Never print `~/.gradle/gradle.properties` or any credential file.",
              "hash": "7e26321f6967"
            }
          },
          {
            "text": "The resolved dependency graph and the API dumps are checked unchanged after each step.",
            "ref": "plan.md#stages",
            "excerpt": {
              "ref": "plan.md#stages",
              "heading": "Stages",
              "paragraph": "Each check of the proof carries its step's id, and the checks run in the order of the table.",
              "hash": "bee7469463d2"
            }
          },
          {
            "text": "No TestKit harness is added, because the comparison covers what it would check.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The Java floor's mechanics (`-Xjdk-release`, `verifyJavaFloor`, removing `jvmToolchain` and the toolchain resolver): `java-floor` (#23). This unit moves the constant and the three places that use it, as they are. · The JVM-library convention, the three modules, the root aggregator, the umbrella, the Dokka aggregate, the page-count checks, the release set and the component-set assertion: `module-split` (#21). · The Dokka job in CI, the project site, the Pages workflow and the branding: #19, after 3.0.0. Dokka's `reportUndocumented` and source links are not set. · Regrouping the imports of the …",
              "hash": "c5f1d4059435"
            }
          }
        ],
        "defense": "Both steps are proved by a byte comparison of the publication files, built in one checkout, with the resolved graph and the API dumps read beside it; it covers what a TestKit harness would check.",
        "steps": [
          {
            "id": "conventions-check",
            "what": "Run step 1's proof against its before-state: the literal scan, the parser tests, the graph, the publication files, the dumps, the build and its counts, the selection, the failure text, the task graph, the wiring probe, the configuration cache and the change set.",
            "check": "Checks A to L",
            "link": "plan.md#step-1-the-conventions"
          },
          {
            "id": "api-reference-check",
            "what": "Run step 2's proof against a before-state taken with Dokka applied and the jars still empty.",
            "check": "Checks W, D2, C2, E2, R, J2, X, F2 and L2",
            "link": "plan.md#step-2-the-api-reference"
          }
        ],
        "tests": [
          "none added: the comparison is a procedure, not a test",
          "the existing tests of every set run for their counts, 406, 354 and 354, after each step"
        ],
        "risks": [
          "A klib records absolute source paths, so both sides of each comparison are built in one checkout, in sequence",
          "The proof never runs `publish`, `publishToMavenLocal` or any Maven Central task"
        ],
        "source": "plan.md The proof",
        "link": "plan.md#the-proof"
      }
    },
    {
      "id": "readme-build-test",
      "group": "Documents",
      "name": "The README's Build & test section",
      "where": "README.md",
      "system": "gradle-build",
      "gap": {
        "kind": "debt",
        "summary": "The Build & test section does not say where the shared build configuration lives or how the API reference is built. The Releasing section's first step sets the version in `build.gradle.kts`, the place this unit moves it from.",
        "evidence": [
          "`README.md:75-108` — Build & test, with the version catalog's paragraph (`:99-103`) and no word on `build-logic` or Dokka",
          "`README.md:119` — \"Set `version` in `build.gradle.kts`\""
        ],
        "source": "../architecture.md §8.1",
        "link": "../architecture.md#81-this-repository"
      },
      "options": [
        {
          "id": "same-change",
          "name": "Say in Build & test where the shared configuration lives and name the Dokka task, in the same change",
          "verdict": "accepted",
          "why": "Each unit updates what it makes untrue in the README in the same change; the version catalog unit and this one own Build & test, for where versions and shared configuration live and the Dokka task.",
          "source": "../architecture.md §8.1",
          "link": "../architecture.md#81-this-repository"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "Build & test describes the three conventions in the included `build-logic` build and what each holds.",
            "state": "as-planned"
          },
          {
            "text": "It lists `./gradlew :build-logic:test`, the build's own tests of every level, among its commands, as part of `check`, and says that `./gradlew :build-logic:<level>Test` runs one level's and that `check` and `build` run those of the levels `-PtestLevel` names, or all of them when it is unset.",
            "state": "amended"
          },
          {
            "text": "It names `dokkaGeneratePublicationHtml`, which writes the API reference to `build/dokka/html`, and `publishAllPublicationsToRehearsalRepository`, which writes the signed set to `build/rehearsal-repo` and uploads nothing.",
            "state": "as-planned"
          },
          {
            "text": "Releasing step 1 sets the version in `gradle.properties`.",
            "state": "as-planned"
          },
          {
            "text": "The rest of the Releasing section is unchanged, left to #31.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "Build & test says how `-PtestLevel` reaches `build-logic`'s tests: `./gradlew :build-logic:<level>Test` runs one level's, and `check` and `build` run those of the levels it names, or all when it is unset, in place of the parser tests running unless the selection left out the deterministic set.",
            "why": "The binding of `build-logic`'s tests to the selected sets changed in the Resolution.",
            "when": "Resolution",
            "link": "plan.md#readme-step-3"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Build & test describes the three convention plugins in the included `build-logic` build and what each holds.",
            "ref": "plan.md#readme-step-1",
            "excerpt": {
              "ref": "plan.md#readme-step-1",
              "heading": "README, step 1",
              "paragraph": "In Build & test, one line joins the command block, aligned with the others:",
              "hash": "134b9ee467ca"
            }
          },
          {
            "text": "Build & test lists `./gradlew :build-logic:test` among its commands, as part of `check`.",
            "ref": "plan.md#readme-step-1",
            "excerpt": {
              "ref": "plan.md#readme-step-1",
              "heading": "README, step 1",
              "paragraph": "In Build & test, one line joins the command block, aligned with the others:",
              "hash": "134b9ee467ca"
            }
          },
          {
            "text": "Build & test names `dokkaGeneratePublicationHtml` and `publishAllPublicationsToRehearsalRepository`, with what each writes.",
            "ref": "plan.md#readme-step-2",
            "excerpt": {
              "ref": "plan.md#readme-step-2",
              "heading": "README, step 2",
              "paragraph": "The sentence on the paragraph from step 1 grows, and a paragraph with a command block follows it:",
              "hash": "23f103248988"
            }
          },
          {
            "text": "Releasing step 1 says the version is set in `gradle.properties`.",
            "ref": "plan.md#readme-step-1",
            "excerpt": {
              "ref": "plan.md#readme-step-1",
              "heading": "README, step 1",
              "paragraph": "In Build & test, one line joins the command block, aligned with the others:",
              "hash": "134b9ee467ca"
            }
          },
          {
            "text": "The rest of the Releasing section is left to #31.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The Java floor's mechanics (`-Xjdk-release`, `verifyJavaFloor`, removing `jvmToolchain` and the toolchain resolver): `java-floor` (#23). This unit moves the constant and the three places that use it, as they are. · The JVM-library convention, the three modules, the root aggregator, the umbrella, the Dokka aggregate, the page-count checks, the release set and the component-set assertion: `module-split` (#21). · The Dokka job in CI, the project site, the Pages workflow and the branding: #19, after 3.0.0. Dokka's `reportUndocumented` and source links are not set. · Regrouping the imports of the …",
              "hash": "c5f1d4059435"
            }
          }
        ],
        "defense": "The change alters how the build is organised and run, so the README says it in the same change: where the shared configuration and the version live, and the commands a maintainer runs. The rest of Releasing waits for the release unit.",
        "steps": [
          {
            "id": "documents",
            "what": "Step 1: add `./gradlew :build-logic:test` to the command block and the paragraph on the conventions, and name `gradle.properties` in Releasing step 1.",
            "files": [
              "README.md"
            ],
            "check": "Check L lists `README.md`",
            "link": "plan.md#readme-step-1"
          },
          {
            "id": "documents-2",
            "what": "Step 2: name Dokka and the rehearsal repository in that paragraph, and add the paragraph with their two commands.",
            "files": [
              "README.md"
            ],
            "check": "Check L2 lists `README.md`",
            "link": "plan.md#readme-step-2"
          }
        ],
        "tests": [
          "none"
        ],
        "risks": [
          "The rehearsal command is named in full, because `publish` also uploads to Maven Central"
        ],
        "source": "plan.md Documentation impact",
        "link": "plan.md#documentation-impact"
      }
    },
    {
      "id": "changelog",
      "group": "Documents",
      "name": "The CHANGELOG entry",
      "where": "CHANGELOG.md",
      "system": "gradle-build",
      "gap": {
        "kind": "missing",
        "summary": "`CHANGELOG.md`'s `[Unreleased]` section has no entry for this change. It holds the entries of #26, #20 and #24.",
        "evidence": [
          "`CHANGELOG.md:7-19` — `[Unreleased]`, with three entries under `Changed`"
        ],
        "source": "../architecture.md §11.2",
        "link": "../architecture.md#112-remaining-units-and-landing-order"
      },
      "options": [
        {
          "id": "api-reference-entry",
          "name": "An entry under `[Unreleased]` for the API reference",
          "verdict": "accepted",
          "why": "Every landing records its entry, and the javadoc jars are what a consumer sees of this change: they now hold the API reference.",
          "source": "../architecture.md §11.2",
          "link": "../architecture.md#112-remaining-units-and-landing-order"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "A `Changed` entry under `[Unreleased]` records the move into convention plugins, with the group and the version in `gradle.properties`, and says that `-PtestLevel` selects among `build-logic`'s own tests by level as it does among the library's.",
            "state": "amended"
          },
          {
            "text": "An `Added` section above `Changed` records the API reference in the javadoc jars and the rehearsal task.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "Step 1's `Changed` entry is brought up to date: `-PtestLevel` selects among `build-logic`'s tests by level, as it does among the library's, which it selects as before.",
            "why": "The three steps land as one change, and the binding changed in the Resolution.",
            "when": "Resolution",
            "link": "plan.md#changelog"
          }
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Step 1 adds a `Changed` entry under `[Unreleased]` for the move into convention plugins.",
            "ref": "plan.md#changelog",
            "excerpt": {
              "ref": "plan.md#changelog",
              "heading": "CHANGELOG",
              "paragraph": "Step 1 adds a `Changed` bullet after the existing three; step 2 adds an `Added` section above `Changed` (Keep a Changelog orders `Added` first); step 3 brings step 1's bullet up to date, since the three steps land as one change. Each ends `(Issue #25)` as the existing entries do.",
              "hash": "22b99202ce78"
            }
          },
          {
            "text": "Step 2 adds an `Added` section above `Changed`, with an entry for the API reference in the javadoc jars and the rehearsal task.",
            "ref": "plan.md#changelog",
            "excerpt": {
              "ref": "plan.md#changelog",
              "heading": "CHANGELOG",
              "paragraph": "Step 1 adds a `Changed` bullet after the existing three; step 2 adds an `Added` section above `Changed` (Keep a Changelog orders `Added` first); step 3 brings step 1's bullet up to date, since the three steps land as one change. Each ends `(Issue #25)` as the existing entries do.",
              "hash": "22b99202ce78"
            }
          }
        ],
        "defense": "One entry per step under `[Unreleased]`, for what the maintainer and a consumer see; no version moves.",
        "steps": [
          {
            "id": "documents",
            "what": "Step 1: a `Changed` entry for the move into convention plugins.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "Check L lists `CHANGELOG.md`",
            "link": "plan.md#changelog"
          },
          {
            "id": "documents-2",
            "what": "Step 2: an `Added` section above `Changed`, for the API reference and the rehearsal task.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "Check L2 lists `CHANGELOG.md`",
            "link": "plan.md#changelog"
          }
        ],
        "tests": [
          "none"
        ],
        "risks": [
          "The release unit (#31) folds both entries into `[3.0.0]`"
        ],
        "source": "plan.md CHANGELOG",
        "link": "plan.md#changelog"
      }
    },
    {
      "id": "jvm-library-convention",
      "group": "Left for later",
      "name": "The JVM-library convention and the root aggregate",
      "where": "build-logic/, build.gradle.kts",
      "system": "build-logic",
      "gap": {
        "kind": "missing",
        "summary": "The build has no Kotlin/JVM module yet. The desktop module, the umbrella and the root project as an aggregator arrive with the module split, and with them the JVM-library convention, the Dokka aggregate of two modules and the umbrella's javadoc jar.",
        "evidence": [
          "`settings.gradle.kts:5` — one project, `GeneralTools`, at the root",
          "`../architecture.md` S14 — the three modules the split adds"
        ],
        "source": "../architecture.md §11.2",
        "link": "../architecture.md#112-remaining-units-and-landing-order"
      },
      "options": [
        {
          "id": "with-module-split",
          "name": "Written in the module split (#21), with the first module that applies it",
          "verdict": "accepted",
          "why": "A convention that no module applies has no publication to compare and nothing to run.",
          "source": "../architecture.md §11.2",
          "link": "../architecture.md#112-remaining-units-and-landing-order"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "changes": [],
        "statements": [
          {
            "state": "as-planned",
            "text": "No JVM-library convention and no root aggregator were written: `build-logic` holds the three conventions alone, and the root project is the one library module, applying `generaltools.kotlin-multiplatform-library`, with no Dokka aggregate of its own; all three stay with the module split, #21."
          }
        ]
      },
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The JVM-library convention, the root aggregator and its Dokka aggregate are left to the module split, #21, because a convention that no module applies has nothing to publish or compare.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The Java floor's mechanics (`-Xjdk-release`, `verifyJavaFloor`, removing `jvmToolchain` and the toolchain resolver): `java-floor` (#23). This unit moves the constant and the three places that use it, as they are. · The JVM-library convention, the three modules, the root aggregator, the umbrella, the Dokka aggregate, the page-count checks, the release set and the component-set assertion: `module-split` (#21). · The Dokka job in CI, the project site, the Pages workflow and the branding: #19, after 3.0.0. Dokka's `reportUndocumented` and source links are not set. · Regrouping the imports of the …",
              "hash": "c5f1d4059435"
            }
          }
        ],
        "defense": "A convention no module applies has nothing to publish or compare; the module split writes it beside the other three, with the same composition, once a module applies it.",
        "steps": [],
        "tests": [],
        "risks": [
          "The module split inherits this layout: one more precompiled script, its marker line in `build-logic`'s build script, and the pins' derivation shared once it has two readers"
        ],
        "source": "plan.md Non-goals, Interfaces with sibling units",
        "link": "plan.md#interfaces-with-sibling-units"
      }
    },
    {
      "id": "dokka-ci-and-site",
      "group": "Left for later",
      "name": "Dokka in CI, the site and the branding",
      "where": ".github/workflows/Build.yml",
      "system": "api-reference-jars",
      "gap": {
        "kind": "risk",
        "summary": "Nothing runs Dokka on every push. Once `failOnWarning` is on, a broken KDoc link fails every task that builds a javadoc jar, and CI, which runs `./gradlew build` only, does not build one.",
        "evidence": [
          "`.github/workflows/Build.yml:19-20` — `./gradlew build`, with no Dokka task"
        ],
        "source": "../architecture.md §8.1",
        "link": "../architecture.md#81-this-repository"
      },
      "options": [
        {
          "id": "left-to-19",
          "name": "Left to #19, which defines the Dokka job with the site, the Pages workflow and the branding; until then each remaining unit runs the root Dokka task among its own checks, and the rehearsal builds every javadoc jar",
          "verdict": "accepted",
          "why": "The job belongs with the site and the workflow around it, and the unit's own Dokka run and the rehearsal catch a broken link before the release.",
          "source": "../architecture.md S15",
          "link": "../architecture.md#s15-api-reference-jars"
        },
        {
          "id": "dokka-in-check",
          "name": "A Dokka job in `check` for 3.0.0",
          "verdict": "declined",
          "why": "It costs a Dokka run on every build, and it is the CI job #19 defines with the site and the workflow around it.",
          "wins": "If #19 landed before the release.",
          "source": "../architecture.md §10",
          "link": "../architecture.md#10-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "changes": [],
        "statements": [
          {
            "state": "as-planned",
            "text": "CI is unchanged: `.github/workflows/Build.yml` runs `./gradlew build` with no Dokka task, and no site, Pages workflow or branding was added; they stay with #19, after 3.0.0."
          },
          {
            "state": "as-planned",
            "text": "The unit ran Dokka under `failOnWarning` itself, at step 2 and again after its last build commit, with no warning, and its signed rehearsal built the four javadoc jars.",
            "ref": "final-implementation.md#3-measurements",
            "excerpt": {
              "ref": "final-implementation.md#3-measurements",
              "heading": "3. Measurements",
              "paragraph": "Each reading was taken in the main checkout on Windows 11, with Gradle 9.0.0 launched on JDK 23.0.2 and the 17 toolchain compiling and running the library's JVM tests, in the order of the proof: the checks of each step on that step's tree, and the readings listed under *After `3eb549b`* on the trees that followed it, two of them on the tree as it stands, with the comment and KDoc text of section 2. The comparisons' outputs were kept in a directory outside the repository.",
              "hash": "e46b332426d8"
            }
          }
        ]
      },
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The Dokka job in CI, the project site, the Pages workflow and the branding are left to #19, after 3.0.0.",
            "ref": "plan.md#non-goals",
            "excerpt": {
              "ref": "plan.md#non-goals",
              "heading": "Non-goals",
              "paragraph": "The Java floor's mechanics (`-Xjdk-release`, `verifyJavaFloor`, removing `jvmToolchain` and the toolchain resolver): `java-floor` (#23). This unit moves the constant and the three places that use it, as they are. · The JVM-library convention, the three modules, the root aggregator, the umbrella, the Dokka aggregate, the page-count checks, the release set and the component-set assertion: `module-split` (#21). · The Dokka job in CI, the project site, the Pages workflow and the branding: #19, after 3.0.0. Dokka's `reportUndocumented` and source links are not set. · Regrouping the imports of the …",
              "hash": "c5f1d4059435"
            }
          },
          {
            "text": "Until then, each change's own Dokka run, or at the latest the release rehearsal, catches a broken KDoc link.",
            "ref": "plan.md#risks--edge-cases",
            "excerpt": {
              "ref": "plan.md#risks--edge-cases",
              "heading": "Risks & edge cases",
              "paragraph": "Breaking changes. None for a consumer: step 1 publishes identical files, step 2 changes four javadoc jars, step 3 publishes nothing new. For the maintainer: `./gradlew build` now compiles `build-logic` and runs its tests, a minute or two on a cold cache; the version is set in `gradle.properties`, not the script (the README says so); from step 3 a selection by `-PtestLevel` runs `build-logic`'s tests of the selected sets too, which take seconds. · A renamed `build-logic`. `gradle.includedBuild(\"build-logic\")` throws `UnknownDomainObjectException` at configuration if the included build's name …",
              "hash": "0422047a01d1"
            }
          }
        ],
        "defense": "The CI job belongs with the site, its workflow and the branding, after 3.0.0; until then each unit's own Dokka run, or at the latest the release rehearsal, catches a broken KDoc link.",
        "steps": [],
        "tests": [],
        "risks": [
          "Until #19, a broken KDoc link fails only the tasks that build a javadoc jar, which CI does not run"
        ],
        "source": "plan.md Non-goals, Risks",
        "link": "plan.md#non-goals"
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "Step 1 publishes nothing new: every POM and Gradle module file stays byte-identical, the jars and klibs with them, and both API dumps stay. Step 2 changes the four javadoc jars alone, from empty to Dokka's pages of the three public packages. Step 3 changes only the build's own tests and how `check` selects them, and publishes nothing. No version moves; the maintainer sets the version in `gradle.properties` and gains a rehearsal that uploads nothing.",
    "release": {
      "bump": "none",
      "version": null,
      "note": "No version moves: `3.0.0` stays unreleased on the integration branch, and the two CHANGELOG entries wait under `[Unreleased]`.",
      "rides": "3.0.0"
    },
    "none": null,
    "downstream": [
      {
        "who": "The published artifacts",
        "kind": "artifact",
        "effect": "additive",
        "summary": "After step 1 every publication's POM and module file is byte-identical; after step 2 each of the four javadoc jars holds Dokka's pages, with the pages of every target, in place of an empty jar, and no other published file differs. Step 3 changes only `build-logic`, its tests and the catalog's test-only MockK entries, which reach no published file.",
        "system": "api-reference-jars",
        "link": "consequences.md#published-artifacts"
      },
      {
        "who": "Consumers of the published library",
        "kind": "consumer",
        "effect": "additive",
        "summary": "Once `3.0.0` is published, a tool or site that opens a javadoc jar finds the API reference of `com.spartanlabs.generaltools`, `com.spartanlabs.geometry` and `com.spartanlabs.geometry.arithmetic`. Coordinates, dependencies, variants, classes and klibs are as they were, so a consumer's build resolves the same graph.",
        "system": "api-reference-jars",
        "link": "consequences.md#what-a-consumer-sees"
      },
      {
        "who": "The maintainer",
        "kind": "operator",
        "effect": "behaviour",
        "summary": "The version is set in `gradle.properties`; `./gradlew build` and CI also compile `build-logic` and run its tests, twenty-nine from step 3 in the component, integration and deterministic sets, which `-PtestLevel` selects among as it does among the library's (`:build-logic:<set>Test` runs one set's); on a recent JDK the component tests print the JVM's warning that MockK's agent was loaded dynamically, and pass; from step 2 a KDoc warning fails every task that builds a javadoc jar; and `publishAllPublicationsToRehearsalRepository` rehearses a signed release into `build/rehearsal-repo`, while the lifecycle `publish` now writes there too and still uploads to Maven Central.",
        "system": "build-logic",
        "link": "consequences.md#what-the-maintainer-sees"
      },
      {
        "who": "The later units `java-floor` (#23) and `module-split` (#21)",
        "kind": "system",
        "effect": "additive",
        "summary": "They build on `build-logic`: the Java floor is one constant whose three uses sit in the multiplatform convention, and a test either unit adds to `build-logic` goes in its set's package, where that set's task and `check` run it; the split adds the JVM-library convention, the root aggregator, the release set and the component-set assertion, keeping the one shared rehearsal cleanup task for all three modules, which two integration tests of `build-logic` hold it to.",
        "system": "build-logic",
        "link": "consequences.md#sibling-units"
      },
      {
        "who": "The release (#31) and the API reference site (#19)",
        "kind": "system",
        "effect": "additive",
        "summary": "The release rehearses with the rehearsal task and folds this unit's two CHANGELOG entries into `[3.0.0]`; the site, its workflow and the Dokka job in CI build on the publishing convention's Dokka and on `GeneralToolsBuild.DOKKA_PUBLICATION_TASK`, after 3.0.0.",
        "system": "publication-proof-and-release-set",
        "link": "consequences.md#neighbouring-issues"
      }
    ],
    "adaptation": [
      {
        "who": "Consumers of the published library",
        "need": "none",
        "summary": "Nothing to change: no downstream repository needs a change for this unit.",
        "system": null,
        "link": "consequences.md#what-a-consumer-sees"
      },
      {
        "who": "The maintainer",
        "need": "required",
        "summary": "Set the version in `gradle.properties` when releasing, and name the rehearsal task in full, because `publish` also uploads to Maven Central.",
        "system": "build-logic",
        "link": "consequences.md#what-the-maintainer-sees"
      }
    ],
    "api": [],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#published-artifacts",
    "changes": [
      {
        "what": "`build-logic` holds twenty-nine tests from step 3, not twenty-six: six component, ten integration and thirteen deterministic.",
        "why": "Quality Review 2's fixes added a test of the rehearsal cleanup and one of its wiring on a root project that publishes, and one that holds every test class to its set's package.",
        "when": "Correction",
        "ref": "final-implementation.md#deviations",
        "entry": "downstream.2",
        "system": "build-logic"
      }
    ],
    "dump": {
      "computed": {
        "base": "1f95fd8",
        "merge": "56d93e9",
        "from": "git"
      },
      "dumps": [
        {
          "path": "api/GeneralTools.api",
          "module": "GeneralTools",
          "changed": false,
          "before": {
            "lines": 337,
            "classes": 25,
            "members": 262
          },
          "after": {
            "lines": 337,
            "classes": 25,
            "members": 262
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        }
      ]
    }
  },
  "tests": {
    "updated": "2026-12-06T19:02:33Z",
    "added": [
      {
        "class": "ParseTestLevelsTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/generaltools/build/ParseTestLevelsTest.kt",
        "tests": 10,
        "rows": [
          "test-set-convention"
        ],
        "stage": "build-tests",
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-06T19:02:33Z"
        }
      },
      {
        "class": "CatalogTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/generaltools/build/CatalogTest.kt",
        "tests": 6,
        "rows": [
          "catalog-in-conventions"
        ],
        "stage": "build-tests",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-06T19:02:33Z"
        }
      },
      {
        "class": "SharedRehearsalCleanupTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/SharedRehearsalCleanupTest.kt",
        "tests": 5,
        "rows": [
          "rehearsal-repository"
        ],
        "stage": "build-tests",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-06T19:02:33Z"
        }
      },
      {
        "class": "RehearsalWiringTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/RehearsalWiringTest.kt",
        "tests": 4,
        "rows": [
          "rehearsal-repository"
        ],
        "stage": "build-tests",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-06T19:02:33Z"
        }
      },
      {
        "class": "BuildLogicTestTasksTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/generaltools/build/BuildLogicTestTasksTest.kt",
        "tests": 3,
        "rows": [
          "test-set-convention"
        ],
        "stage": "build-tests",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-06T19:02:33Z"
        }
      },
      {
        "class": "TestSetPackagesTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/generaltools/build/TestSetPackagesTest.kt",
        "tests": 1,
        "rows": [
          "test-set-convention"
        ],
        "stage": "Quality Review 2 fixes",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-06T19:02:33Z"
        }
      }
    ],
    "amended": [],
    "relevant": []
  },
  "roadmap": {
    "issue": 7,
    "title": "Make GeneralTools Kotlin Multiplatform (Color and geometry usable from common code)",
    "asOf": "2026-12-05",
    "items": [
      {
        "issue": 26,
        "title": "Depend on kotlin-logging 8.0.7",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 20,
        "title": "Log through kotlin-logging in the JVM sources as well (MiscJvm.kt, UserActions.kt)",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
      },
      {
        "issue": 24,
        "title": "Keep dependency and plugin versions in a version catalog",
        "state": "CLOSED",
        "stateReason": "COMPLETED"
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
  "notes": {
    "corrections": [
      {
        "what": "Quality Review 1's verdict was recorded a second time when it was sent again at 17:30:42Z, after the Resolution's report of 17:28:58Z. The second recording moved the verdict's time from 17:26:17Z to 17:30:42Z and the plan's revision start with it, added a second trail entry, put the verdict's detail and its four Rows' glow back over the Resolution's, set the Tests Tab back to 8 tests of ParseTestLevelsTest where the Resolution reported 10, and dropped the link to the pass's test report. The board is put back to its state before the second recording, rebuilt from the recorded events and confirmed by replaying them: recording the verdict again onto the rebuilt board gives the board as it stood before this correction. No later event needed applying again. The verdict's counts (5 test findings, none in the code; 1 minor, 4 other), which the first sending carried in a form that was not read, are kept from the second, as the same verdict's counts.",
        "when": "2026-12-06"
      },
      {
        "what": "Four references to `final-implementation.md#deviations` named no section of the as-built record, whose deviations are under its heading 2: the references to the test of where the tests sit, to the one list of the seven sets and to the rehearsal tests on a root project that publishes now name those subsections, and the statement that `ParseTestLevelsTest` holds ten tests names section 1, whose table counts them.",
        "when": "2026-12-06"
      }
    ]
  },
  "issueBoards": {
    "20": "../20-jvm-logging/dashboard.html",
    "24": "../24-version-catalog/dashboard.html",
    "26": "../26-kotlin-logging-version/dashboard.html"
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "gradle-build": "../../../dashboards/gradle-build/index.html"
    }
  }
}
);
