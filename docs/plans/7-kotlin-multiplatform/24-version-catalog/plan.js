/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/GeneralTools",
  "issue": 24,
  "slug": "24-version-catalog",
  "folder": "docs/plans/7-kotlin-multiplatform/24-version-catalog",
  "kind": "issue",
  "title": "Version catalog",
  "issueTitle": "Keep dependency and plugin versions in a version catalog",
  "function": "The organization's multiplatform policy has every multiplatform library keep the versions of its dependencies and plugins in a version catalog, `gradle/libs.versions.toml` ([Multiplatform libraries: Version catalog](https://github.com/SpartanLaboratories/.github/blob/main/policy/build/multiplatform.md#version-catalog)). GeneralTools becomes a multiplatform library on `feat/issue-7-kotlin-multiplatform`, yet every plugin and dependency version there is a literal in the build script and `gradle/` holds only the wrapper (#24). This unit, the third of the remaining Kotlin Multiplatform units, adds the catalog with the version of every dependency and plugin the build uses and makes the build read each version from it, with no value changing; the README's Build & test section says where the versions live. The toolchain resolver's version stays a literal in `settings.gradle.kts`, which cannot read a catalog, until the Java floor unit removes the resolver. What it leaves provable: every generated POM and module file is byte-identical, both API dumps are unchanged, and the resolver's is the only version literal left outside the catalog.",
  "status": "built",
  "sized": "2026-12-05T12:20:40Z",
  "parent": {
    "issue": 7,
    "board": "../dashboard.html"
  },
  "fixOf": null,
  "branch": "fix/issue-24-version-catalog",
  "baseline": {
    "ref": "master",
    "sha": "391938eb2c5ce0a01d69e886d5b3dc0cd0ab0da2",
    "date": "2026-12-05"
  },
  "asBuilt": {
    "sha": "1f95fd8d72ad155a486f9f5b1ceaf541c913674f",
    "merge": "1f95fd8d72ad155a486f9f5b1ceaf541c913674f",
    "pr": 38,
    "date": "2026-12-05",
    "at": "2026-12-05T13:46:02Z",
    "footprint": {
      "computed": {
        "base": "391938e",
        "merge": "1f95fd8",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 27,
        "add": 16750,
        "del": 3083,
        "byKind": {
          "build": {
            "files": 3,
            "add": 45,
            "del": 16
          },
          "documents": {
            "files": 5,
            "add": 563,
            "del": 1
          },
          "boards": {
            "files": 19,
            "add": 16142,
            "del": 3066
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 22,
          "add": 16697,
          "del": 3066,
          "kinds": {
            "documents": 555,
            "boards": 19208
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 15,
              "add": 16563,
              "del": 2937,
              "kinds": {
                "documents": 555,
                "boards": 18945
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/7-kotlin-multiplatform/",
                  "files": 12,
                  "add": 15960,
                  "del": 2787,
                  "kinds": {
                    "documents": 555,
                    "boards": 18192
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/7-kotlin-multiplatform/24-version-catalog/",
                      "files": 5,
                      "add": 10340,
                      "del": 0,
                      "kinds": {
                        "documents": 506,
                        "boards": 9834
                      },
                      "system": null
                    },
                    {
                      "path": "docs/plans/7-kotlin-multiplatform/20-jvm-logging/",
                      "files": 3,
                      "add": 2973,
                      "del": 600,
                      "kinds": {
                        "boards": 3573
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
              "add": 134,
              "del": 129,
              "kinds": {
                "boards": 263
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/gradle-build/",
                  "files": 3,
                  "add": 67,
                  "del": 63,
                  "kinds": {
                    "boards": 130
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "gradle/",
          "files": 1,
          "add": 28,
          "del": 0,
          "kinds": {
            "build": 28
          },
          "system": "version-catalog"
        }
      ],
      "largest": [
        {
          "path": "docs/plans/7-kotlin-multiplatform/24-version-catalog/dashboard.html",
          "add": 6797,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/dashboard.html",
          "add": 866,
          "del": 729,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/plan.js",
          "add": 866,
          "del": 729,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/plan.json",
          "add": 866,
          "del": 729,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/24-version-catalog/plan.js",
          "add": 1520,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/24-version-catalog/plan.json",
          "add": 1517,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/20-jvm-logging/dashboard.html",
          "add": 991,
          "del": 200,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/20-jvm-logging/plan.js",
          "add": 991,
          "del": 200,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/20-jvm-logging/plan.json",
          "add": 991,
          "del": 200,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/24-version-catalog/plan.md",
          "add": 352,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 201,
          "del": 50,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 201,
          "del": 50,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 201,
          "del": 50,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/24-version-catalog/final-implementation.md",
          "add": 154,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/gradle-build/index.html",
          "add": 54,
          "del": 51,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 42,
          "del": 41,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/7-kotlin-multiplatform/impact.md",
          "add": 49,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build.gradle.kts",
          "add": 16,
          "del": 16,
          "bin": false,
          "kind": "build",
          "system": "gradle-build"
        },
        {
          "path": "gradle/libs.versions.toml",
          "add": 28,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "version-catalog"
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 12,
          "del": 12,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/gradle-build/workspace.dsl",
          "add": 9,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/workspace.dsl",
          "add": 7,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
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
          "path": "docs/dashboards/gradle-build/state.json",
          "add": 4,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "README.md",
          "add": 5,
          "del": 1,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "CHANGELOG.md",
          "add": 3,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "settings.gradle.kts",
          "add": 1,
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
      "slug": "version-catalog",
      "name": "Version catalog",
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
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-05T13:46:02Z",
    "updated": "2026-12-05T13:46:02Z",
    "detail": "Landed in PR #38.",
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
        "name": "Baseline: the literal scan read red, the resolved graph and the publication files taken before the edit",
        "state": "done",
        "rows": [
          "plugin-versions",
          "kotlin-floor",
          "dependency-versions"
        ],
        "started": "2026-12-05T12:59:49Z",
        "finished": "2026-12-05T13:00:53Z",
        "report": "At 391938e the literal scan printed ten lines, as expected: build.gradle.kts:16, 17, 21, 29, 30, 74, 82, 83 and 89, and settings.gradle.kts:2. The baseline dependency graph (986 lines) and the eight publication files (pom-default.xml and module.json for kotlinMultiplatform, jvm, js and wasmJs) were taken before any edit."
      },
      {
        "id": "edit",
        "name": "Add the catalog and read it from the build script; the comment in the settings script",
        "state": "done",
        "rows": [
          "catalog-file",
          "plugin-versions",
          "kotlin-floor",
          "dependency-versions",
          "toolchain-resolver-version"
        ],
        "started": "2026-12-05T13:00:53Z",
        "finished": "2026-12-05T13:01:19Z",
        "report": "gradle/libs.versions.toml added with seven versions, five library entries and two plugin aliases. build.gradle.kts now takes both plugins through alias(libs.plugins...), the five libraries through libs accessors, and the language/API pin from the kotlin-floor version via KotlinVersion.fromVersion; stdlibFloor is gone (nine lines replaced by nine). settings.gradle.kts gains one comment line above the toolchain resolver."
      },
      {
        "id": "after",
        "name": "The literal scan read green, and one catalog edit moves the build",
        "state": "done",
        "rows": [
          "catalog-file",
          "plugin-versions",
          "kotlin-floor",
          "dependency-versions",
          "toolchain-resolver-version",
          "group-and-version"
        ],
        "started": "2026-12-05T13:01:19Z",
        "finished": "2026-12-05T13:01:48Z",
        "report": "Check A now prints exactly the two permitted lines: the project's own version = \"3.0.0\" (build.gradle.kts:21) and the toolchain resolver's version \"1.0.0\" (settings.gradle.kts:3). Check B: with the catalog's kotlin-logging entry set to 8.0.6, dependencyInsight on jvmRuntimeClasspath read io.github.oshai:kotlin-logging:8.0.6; the entry was then set back to 8.0.7."
      },
      {
        "id": "compare",
        "name": "Resolved graph and publication files compared with the baseline",
        "state": "done",
        "rows": [
          "plugin-versions",
          "kotlin-floor",
          "dependency-versions"
        ],
        "started": "2026-12-05T13:01:48Z",
        "finished": "2026-12-05T13:02:11Z",
        "report": "Check C: the dependency graph after the edit (986 lines) is identical to the baseline's; diff prints nothing. Check D: the eight generated publication files (pom-default.xml and module.json for kotlinMultiplatform, jvm, js and wasmJs) are byte-identical to the baseline's; diff -r prints nothing, so the artifact sizes and digests the module files list are unchanged too."
      },
      {
        "id": "api",
        "name": "API dumps and Yarn lock unchanged",
        "state": "done",
        "rows": [
          "plugin-versions",
          "kotlin-floor",
          "dependency-versions"
        ],
        "started": "2026-12-05T13:02:11Z",
        "finished": "2026-12-05T13:02:23Z",
        "report": "Check E: ./gradlew checkKotlinAbi passed (BUILD SUCCESSFUL) without either dump being rewritten, and git diff --exit-code -- api kotlin-js-store is empty: api/GeneralTools.api, api/GeneralTools.klib.api and kotlin-js-store/yarn.lock are unchanged."
      },
      {
        "id": "change-set",
        "name": "Change set check",
        "state": "done",
        "rows": [
          "catalog-file",
          "java-floor-constant",
          "wrapper-and-ci-versions",
          "literal-guard"
        ],
        "started": "2026-12-05T13:02:23Z",
        "finished": "2026-12-05T13:02:32Z",
        "report": "Check F: git status lists build.gradle.kts and settings.gradle.kts modified and gradle/libs.versions.toml new, besides the plan folder and the generated board files. git diff --numstat shows build.gradle.kts at nine lines added and nine removed and settings.gradle.kts at one added. README.md and CHANGELOG.md are not changed yet: their text from the plan's Documentation impact is applied in the documentation step."
      }
    ],
    "remediation": {
      "pass": 1,
      "route": "on-the-spot",
      "steps": [
        {
          "name": "Anchor the plan's closing check of the kotlin-logging version to the version line",
          "state": "done",
          "finished": "2026-12-05T13:09:31Z",
          "report": "The plan's closing check now matches the version line alone and prints the one line it states, kotlin-logging = \"8.0.7\". The build is unchanged."
        }
      ]
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-05T13:46:02Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-05T12:20:40Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-05T12:20:40Z",
          "ended": "2026-12-05T12:58:52Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "sized",
            "at": "2026-12-05T12:20:40Z"
          },
          "detail": "Move every dependency and plugin version of the build script into gradle/libs.versions.toml and read it from the build, with no version changing.",
          "plan": {
            "state": "re-pass",
            "from": "parent",
            "since": "2026-12-05T12:20:40Z"
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-05T12:58:52Z",
          "ended": "2026-12-05T12:59:49Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-05T12:58:52Z"
          },
          "detail": "The plan moves the seven versions of the build's two plugins and five libraries into gradle/libs.versions.toml, reads them through the generated accessors with one floor version feeding both the language pin and the stdlib requirement, and proves no value changed by a literal scan that is red at the baseline and by comparing the resolved graph, the publication files and the API dumps.",
          "branch": "fix/issue-24-version-catalog"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-05T12:59:49Z",
          "ended": "2026-12-05T13:03:05Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-05T13:02:32Z",
            "note": "change-set reported done; Quality Review next"
          },
          "detail": "Check F: git status lists build.gradle.kts and settings.gradle.kts modified and gradle/libs.versions.toml new, besides the plan folder and the generated board files. git diff --numstat shows build.gradle.kts at nine lines added and nine removed and settings.gradle.kts at one added. README.md and CHANGELOG.md are not changed yet: their text from the plan's Documentation impact is applied in the documentation step.",
          "stages": [
            {
              "id": "baseline",
              "name": "Baseline: the literal scan read red, the resolved graph and the publication files taken before the edit",
              "state": "done",
              "rows": [
                "plugin-versions",
                "kotlin-floor",
                "dependency-versions"
              ],
              "started": "2026-12-05T12:59:49Z",
              "finished": "2026-12-05T13:00:53Z",
              "report": "At 391938e the literal scan printed ten lines, as expected: build.gradle.kts:16, 17, 21, 29, 30, 74, 82, 83 and 89, and settings.gradle.kts:2. The baseline dependency graph (986 lines) and the eight publication files (pom-default.xml and module.json for kotlinMultiplatform, jvm, js and wasmJs) were taken before any edit."
            },
            {
              "id": "edit",
              "name": "Add the catalog and read it from the build script; the comment in the settings script",
              "state": "done",
              "rows": [
                "catalog-file",
                "plugin-versions",
                "kotlin-floor",
                "dependency-versions",
                "toolchain-resolver-version"
              ],
              "started": "2026-12-05T13:00:53Z",
              "finished": "2026-12-05T13:01:19Z",
              "report": "gradle/libs.versions.toml added with seven versions, five library entries and two plugin aliases. build.gradle.kts now takes both plugins through alias(libs.plugins...), the five libraries through libs accessors, and the language/API pin from the kotlin-floor version via KotlinVersion.fromVersion; stdlibFloor is gone (nine lines replaced by nine). settings.gradle.kts gains one comment line above the toolchain resolver."
            },
            {
              "id": "after",
              "name": "The literal scan read green, and one catalog edit moves the build (checks A and B)",
              "state": "done",
              "rows": [
                "catalog-file",
                "plugin-versions",
                "kotlin-floor",
                "dependency-versions",
                "toolchain-resolver-version",
                "group-and-version"
              ],
              "started": "2026-12-05T13:01:19Z",
              "finished": "2026-12-05T13:01:48Z",
              "report": "Check A now prints exactly the two permitted lines: the project's own version = \"3.0.0\" (build.gradle.kts:21) and the toolchain resolver's version \"1.0.0\" (settings.gradle.kts:3). Check B: with the catalog's kotlin-logging entry set to 8.0.6, dependencyInsight on jvmRuntimeClasspath read io.github.oshai:kotlin-logging:8.0.6; the entry was then set back to 8.0.7."
            },
            {
              "id": "compare",
              "name": "Resolved graph and publication files compared with the baseline (checks C and D)",
              "state": "done",
              "rows": [
                "plugin-versions",
                "kotlin-floor",
                "dependency-versions"
              ],
              "started": "2026-12-05T13:01:48Z",
              "finished": "2026-12-05T13:02:11Z",
              "report": "Check C: the dependency graph after the edit (986 lines) is identical to the baseline's; diff prints nothing. Check D: the eight generated publication files (pom-default.xml and module.json for kotlinMultiplatform, jvm, js and wasmJs) are byte-identical to the baseline's; diff -r prints nothing, so the artifact sizes and digests the module files list are unchanged too."
            },
            {
              "id": "api",
              "name": "API dumps and Yarn lock unchanged (check E)",
              "state": "done",
              "rows": [
                "plugin-versions",
                "kotlin-floor",
                "dependency-versions"
              ],
              "started": "2026-12-05T13:02:11Z",
              "finished": "2026-12-05T13:02:23Z",
              "report": "Check E: ./gradlew checkKotlinAbi passed (BUILD SUCCESSFUL) without either dump being rewritten, and git diff --exit-code -- api kotlin-js-store is empty: api/GeneralTools.api, api/GeneralTools.klib.api and kotlin-js-store/yarn.lock are unchanged."
            },
            {
              "id": "change-set",
              "name": "Change set check (check F)",
              "state": "done",
              "rows": [
                "catalog-file",
                "java-floor-constant",
                "wrapper-and-ci-versions",
                "literal-guard"
              ],
              "started": "2026-12-05T13:02:23Z",
              "finished": "2026-12-05T13:02:32Z",
              "report": "Check F: git status lists build.gradle.kts and settings.gradle.kts modified and gradle/libs.versions.toml new, besides the plan folder and the generated board files. git diff --numstat shows build.gradle.kts at nine lines added and nine removed and settings.gradle.kts at one added. README.md and CHANGELOG.md are not changed yet: their text from the plan's Documentation impact is applied in the documentation step."
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-05T13:03:05Z",
          "ended": "2026-12-05T13:09:23Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-05T13:03:05Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-05",
              "at": "2026-12-05T13:09:23Z",
              "findings": {
                "test": 0,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 0
              },
              "route": "on-the-spot",
              "note": "One minor finding, in the plan's proof and not in the build: the closing line of check B, which reads the catalog's kotlin-logging version back as 8.0.7, matched the library entry as well as the version line, so it printed two lines where the plan states one. It touches the dependency versions Row. No test set had anything to run: the change touches only the build scripts, and the identical publication files and resolved dependency graph show the library unaffected. The Correction anchored the check to the version line; the build is unchanged."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-05T13:09:23Z",
          "ended": "2026-12-05T13:09:42Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-05T13:09:31Z",
            "note": "1 of 1 sub-step done"
          },
          "detail": "The plan's closing check now matches the version line alone and prints the one line it states, kotlin-logging = \"8.0.7\". The build is unchanged.",
          "remediation": {
            "pass": 1,
            "route": "on-the-spot",
            "steps": [
              {
                "name": "Anchor the plan's closing check of the kotlin-logging version to the version line",
                "state": "done",
                "finished": "2026-12-05T13:09:31Z",
                "report": "The plan's closing check now matches the version line alone and prints the one line it states, kotlin-logging = \"8.0.7\". The build is unchanged."
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-05",
              "at": "2026-12-05T13:09:23Z",
              "findings": {
                "test": 0,
                "code": 1
              },
              "severity": {
                "minor": 1,
                "other": 0
              },
              "route": "on-the-spot",
              "note": "One minor finding, in the plan's proof and not in the build: the closing line of check B, which reads the catalog's kotlin-logging version back as 8.0.7, matched the library entry as well as the version line, so it printed two lines where the plan states one. It touches the dependency versions Row. No test set had anything to run: the change touches only the build scripts, and the identical publication files and resolved dependency graph show the library unaffected. The Correction anchored the check to the version line; the build is unchanged."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-05T13:09:42Z",
          "ended": "2026-12-05T13:45:18Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-05T13:43:41Z",
            "note": "6 of 6 tasks done"
          },
          "detail": "Document: 6 of 6 tasks done; every task done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-05T13:09:42Z",
                "finished": "2026-12-05T13:13:19Z",
                "report": "The review finds four line comments to correct: two state more than holds (the settings script's one version outside the catalog, and the floor as the whole stdlib requirement), and two in the build script still give the reason for, or repeat, a version that now lives in the catalog. A fifth, above the plugins, tells the history of the move to one multiplatform module and is reworded to its constraints."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-05T13:13:19Z",
                "finished": "2026-12-05T13:18:40Z",
                "report": "The build files' comments now agree with the catalog: the floor's reason sits with its value, the resolver's reason reads the same in the catalog and the settings script, the web consumers' requirement is the compiler's major.minor, kotlin-logging's exact version is named as the organization's one version, and no comment quotes a call that moved. Only comments changed, and the build still configures."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-05T13:18:40Z",
                "finished": "2026-12-05T13:32:39Z",
                "report": "The as-built record gives the build's state, its measurements on the final tree and four deviations from the plan, all in comment wording and the commit split; the parent folder's impact record gives the unit's section and the follow-ups the later build units take."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-05T13:32:39Z",
                "finished": "2026-12-05T13:33:42Z",
                "report": "The README's Build & test section says that dependency and plugin versions live in the version catalog, names the toolchain resolver's plugin version as the one exception, and keeps the Yarn lock step after a Kotlin bump; the CHANGELOG's Unreleased section gets the build's entry, which says no version, published file or API dump changes."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-05T13:33:42Z",
                "finished": "2026-12-05T13:41:08Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-05T13:41:08Z",
                "finished": "2026-12-05T13:43:41Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-05T13:45:18Z",
          "ended": "2026-12-05T13:46:00Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-05T13:45:18Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-05T13:46:00Z",
          "ended": "2026-12-05T13:46:02Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-05T13:46:02Z"
          },
          "detail": "Landed in PR #38."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-05",
        "at": "2026-12-05T13:09:23Z",
        "findings": {
          "test": 0,
          "code": 1
        },
        "severity": {
          "minor": 1,
          "other": 0
        },
        "route": "on-the-spot",
        "note": "One minor finding, in the plan's proof and not in the build: the closing line of check B, which reads the catalog's kotlin-logging version back as 8.0.7, matched the library entry as well as the version line, so it printed two lines where the plan states one. It touches the dependency versions Row. No test set had anything to run: the change touches only the build scripts, and the identical publication files and resolved dependency graph show the library unaffected. The Correction anchored the check to the version line; the build is unchanged."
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
          "started": "2026-12-05T13:09:42Z",
          "finished": "2026-12-05T13:13:19Z",
          "report": "The review finds four line comments to correct: two state more than holds (the settings script's one version outside the catalog, and the floor as the whole stdlib requirement), and two in the build script still give the reason for, or repeat, a version that now lives in the catalog. A fifth, above the plugins, tells the history of the move to one multiplatform module and is reworded to its constraints."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-05T13:13:19Z",
          "finished": "2026-12-05T13:18:40Z",
          "report": "The build files' comments now agree with the catalog: the floor's reason sits with its value, the resolver's reason reads the same in the catalog and the settings script, the web consumers' requirement is the compiler's major.minor, kotlin-logging's exact version is named as the organization's one version, and no comment quotes a call that moved. Only comments changed, and the build still configures."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-05T13:18:40Z",
          "finished": "2026-12-05T13:32:39Z",
          "report": "The as-built record gives the build's state, its measurements on the final tree and four deviations from the plan, all in comment wording and the commit split; the parent folder's impact record gives the unit's section and the follow-ups the later build units take."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-05T13:32:39Z",
          "finished": "2026-12-05T13:33:42Z",
          "report": "The README's Build & test section says that dependency and plugin versions live in the version catalog, names the toolchain resolver's plugin version as the one exception, and keeps the Yarn lock step after a Kotlin bump; the CHANGELOG's Unreleased section gets the build's entry, which says no version, published file or API dump changes."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-05T13:33:42Z",
          "finished": "2026-12-05T13:41:08Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-05T13:41:08Z",
          "finished": "2026-12-05T13:43:41Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gap from the parent's research",
      "date": "2026-11-22",
      "ref": "../research/README.md#build-structure-convention-plugins-and-the-version-catalog",
      "note": "The parent's verified research: one catalog, `gradle/libs.versions.toml`, holding every version the build uses, read by the module scripts through the generated `libs` accessors; observed in a scratch build to leave every POM and module file byte-identical."
    },
    {
      "column": "considered",
      "label": "Architecture signed off",
      "date": "2026-11-22",
      "ref": "../architecture.md#112-remaining-units-and-landing-order",
      "note": "The parent's architecture: this unit third in the landing order, after the version move and before the convention plugins, its scope, its verdict for each version literal and what it leaves provable."
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-05",
      "ref": "plan.md",
      "note": "Seven versions move into `gradle/libs.versions.toml`, and the build script reads both plugins, five libraries and the Kotlin floor through the generated accessors, one floor version feeding the language pin and the `kotlin-stdlib` requirement; the README says where versions live and a CHANGELOG entry follows. Proved by a literal scan that is red today, an unchanged resolved graph, byte-identical publication files and unchanged API dumps; no version moves."
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-05",
      "ref": "PR #38",
      "note": "merged as 1f95fd8"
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
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "Branch `fix/issue-24-version-catalog` cut; implementation starts at baseline"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "baseline done; edit current: Add the catalog and read it from the build script; the comment in the settings script"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "edit done; after current: The literal scan read green, and one catalog edit moves the build (checks A and B)"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "after done; compare current: Resolved graph and publication files compared with the baseline (checks C and D)"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "compare done; api current: API dumps and Yarn lock unchanged (check E)"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "api done; change-set current: Change set check (check F)"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "Implementation done (6 stages); Quality Review next"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "Quality Review 1: changes requested, 1 finding (1 minor; 1 code)"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "Correction: 1 sub-step done; every sub-step done"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "Document: every task done"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "Merge: merging it in PR #38",
      "ref": "PR #38"
    },
    {
      "date": "2026-12-05",
      "column": "built",
      "label": "Landed in PR #38, merge 1f95fd8",
      "ref": "PR #38"
    }
  ],
  "rows": [
    {
      "id": "catalog-file",
      "group": "Code",
      "name": "The version catalog",
      "system": "version-catalog",
      "where": "gradle/libs.versions.toml",
      "gap": {
        "kind": "missing",
        "summary": "The repository has no version catalog. `gradle/` holds only the wrapper, so no file holds the build's versions once, as the organization's multiplatform policy asks of a multiplatform library.",
        "evidence": [
          "`gradle/` — `wrapper/gradle-wrapper.jar` and `wrapper/gradle-wrapper.properties` only, at the baseline",
          "`architecture.md` S11 — the catalog holds the version of every dependency and every plugin once, with the library entries and the plugin aliases built from them"
        ],
        "source": "../architecture.md §3.1",
        "link": "../architecture.md#31-this-repository-at-the-baseline"
      },
      "options": [
        {
          "id": "one-catalog",
          "name": "`gradle/libs.versions.toml` with every dependency and plugin version, its library entries and plugin aliases built from them",
          "verdict": "accepted",
          "why": "Each version exists once, and the root build reads the file by default. The convention plugins that follow read the same file, which is why the catalog lands before them.",
          "source": "../architecture.md S11",
          "link": "../architecture.md#s11-version-catalog",
          "summary": "Seven versions under `[versions]`, five library entries under `[libraries]` and two plugin aliases under `[plugins]`, each version written once and referenced with `version.ref`. Gradle reads the file as the catalog `libs` with no entry in the settings file."
        },
        {
          "id": "entries-ahead",
          "name": "Entries for Dokka and the Kotlin/JVM plugin now, as the architecture's S11 lists Dokka",
          "verdict": "declined",
          "why": "An entry no script reads is not a version of the build: the Dokka version and plugin alias arrive with `convention-plugins` (#25), and the Kotlin/JVM plugin alias with `module-split` (#21).",
          "source": "plan.md Not in this fix",
          "link": "plan.md#not-in-this-fix"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`gradle/libs.versions.toml` holds each version of the build's dependencies and plugins once, with a library entry for each of the five libraries and a plugin alias for each of the two plugins.",
            "ref": "plan.md#gradlelibsversionstoml-new",
            "excerpt": {
              "ref": "plan.md#gradlelibsversionstoml-new",
              "heading": "`gradle/libs.versions.toml` (new)",
              "paragraph": "Entries are sorted within each table. The comments carry what the literals' comments said: the floor's two roles, and that kotlin-logging is an exact version. Versions are separate from the entries that use them, so each is written once.",
              "hash": "aeb55e892fdd"
            }
          },
          {
            "text": "The catalog holds only what the build uses today: the Dokka version and the Kotlin/JVM plugin alias are added by the units that first use them.",
            "ref": "plan.md#not-in-this-fix",
            "excerpt": {
              "ref": "plan.md#not-in-this-fix",
              "heading": "Not in this fix",
              "paragraph": "The toolchain resolver's version. A settings file cannot read a catalog, so it stays a literal in `settings.gradle.kts` until `java-floor` (#23) removes the resolver. · Entries for what the build does not use yet. An entry no script reads is not a version of the build: the Dokka version and plugin alias arrive with `convention-plugins` (#25), and the Kotlin/JVM plugin alias with `module-split` (#21). · The Java floor (`jvmFloor`), which is a property of the output and not the version of a dependency; the project's own version, which `convention-plugins` moves to `gradle.properties`; the …",
              "hash": "1e5999d190fe"
            }
          }
        ],
        "defense": "One new file of the build: seven versions, five library entries and two plugin aliases, each value the one the baseline writes as a literal. It is the file the later build units read, so its entry names are their contract.",
        "steps": [
          {
            "id": "2",
            "what": "Create `gradle/libs.versions.toml` with the seven versions, the five library entries and the two plugin aliases, sorted within each table, its comments carrying the floor's two roles and kotlin-logging's exact version.",
            "files": [
              "gradle/libs.versions.toml"
            ],
            "check": "Check B: one edit of the catalog's kotlin-logging entry moves `dependencyInsight` on `jvmRuntimeClasspath` to 8.0.6",
            "link": "plan.md#gradlelibsversionstoml-new"
          }
        ],
        "tests": [
          "none: no test is added to any named test set; check B of the proof is red at the baseline, where the file does not exist"
        ],
        "risks": [
          "A missing or renamed alias fails the script's compilation at the accessor that names it; the entry names are what the next build units read",
          "`kotlin` is both an entry and the parent of `kotlin-floor` and `kotlin-logging`, so its value reads `libs.versions.kotlin.asProvider()`; the build reads the Kotlin version through the plugin alias only"
        ],
        "source": "plan.md Requirements, gradle/libs.versions.toml, Risks",
        "link": "plan.md#gradlelibsversionstoml-new"
      },
      "asBuilt": {
        "state": "as-planned",
        "changes": [],
        "files": [
          "gradle/libs.versions.toml"
        ],
        "statements": [
          {
            "state": "as-planned",
            "text": "`gradle/libs.versions.toml` was added with seven versions, five library entries and two plugin aliases, each value the baseline's literal. With its kotlin-logging entry set to 8.0.6, `dependencyInsight` on `jvmRuntimeClasspath` read 8.0.6 (check B), and the entry was set back to 8.0.7."
          },
          {
            "state": "as-planned",
            "text": "The catalog holds only what the build uses: it has no Dokka version and no Kotlin/JVM plugin alias."
          }
        ]
      }
    },
    {
      "id": "plugin-versions",
      "group": "Code",
      "name": "The plugin versions of the build script",
      "system": "gradle-build",
      "where": "build.gradle.kts",
      "gap": {
        "kind": "debt",
        "summary": "The Kotlin and publishing plugins are applied with literal versions. A plugin bump edits the build script itself, and the convention plugins to come could not read those versions.",
        "evidence": [
          "`build.gradle.kts:16` — `kotlin(\"multiplatform\") version \"2.4.21\"`",
          "`build.gradle.kts:17` — `id(\"com.vanniktech.maven.publish\") version \"0.37.0\"`"
        ],
        "source": "../architecture.md §3.1",
        "link": "../architecture.md#31-this-repository-at-the-baseline"
      },
      "options": [
        {
          "id": "plugin-aliases",
          "name": "Plugin aliases under `[plugins]`, applied through the generated `libs` accessors",
          "verdict": "accepted",
          "why": "The root script and, later, the modules use the same alias, and `build-logic` turns the same aliases into its own dependencies, so each plugin version exists once.",
          "source": "../architecture.md §8.2",
          "link": "../architecture.md#82-adoption-verdicts",
          "summary": "`[plugins]` holds `kotlin-multiplatform` and `vanniktech-maven-publish`, each with its `version.ref`, and the root script applies them with `alias(...)`."
        },
        {
          "id": "core-plugin-name",
          "name": "A publishing plugin alias named `maven-publish`",
          "verdict": "declined",
          "why": "It would read as Gradle's core `maven-publish` plugin, so the alias is named for its vendor.",
          "source": "plan.md gradle/libs.versions.toml",
          "link": "plan.md#gradlelibsversionstoml-new"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`build.gradle.kts` applies the Kotlin Multiplatform and publishing plugins through the catalog's plugin aliases, with no version literal of its own.",
            "ref": "plan.md#buildgradlekts",
            "excerpt": {
              "ref": "plan.md#buildgradlekts",
              "heading": "`build.gradle.kts`",
              "paragraph": "Nine lines are replaced by nine, in five places; nothing else in the script moves. `stdlibFloor` had one use (`:72`), which the diff replaces, so the variable goes. `webStdlib` (derived from the plugin's own `coreLibrariesVersion`), `kotlin(\"test\")` (versioned by the plugin), `jvmFloor` and the project's `version` carry no catalog version and stay.",
              "hash": "22806abda31b"
            }
          }
        ],
        "defense": "Two lines of the build script's `plugins` block: each plugin is applied through its alias, with the same id and version as before, so the plugins the build resolves do not move.",
        "steps": [
          {
            "id": "2",
            "what": "Replace the two plugin lines of `build.gradle.kts` with `alias(libs.plugins.kotlin.multiplatform)` and `alias(libs.plugins.vanniktech.maven.publish)`.",
            "files": [
              "build.gradle.kts"
            ],
            "check": "Check A no longer prints `build.gradle.kts:16` or `:17`",
            "link": "plan.md#buildgradlekts"
          }
        ],
        "tests": [
          "none: no test is added; checks A, C, D and E of the proof"
        ],
        "risks": [
          "A missing or renamed alias fails the script's compilation at the accessor that names it"
        ],
        "source": "plan.md Requirements, build.gradle.kts, Risks",
        "link": "plan.md#buildgradlekts"
      },
      "asBuilt": {
        "state": "amended",
        "changes": [
          {
            "what": "The comment on the `plugins` block says what the module requires (`java-library` cannot be applied with the multiplatform plugin, and `kotlin-dsl` is not applied because its SLF4J provider conflicts with logback on the test classpath), where it told how the module came to be; the pins comment names the catalog's `kotlin` version",
            "why": "A comment says what the code requires and does, not how it came about, and a comment that spells out the compiler's version would go stale at the next bump",
            "when": "Document step, Reconcile documentation",
            "ref": "final-implementation.md#the-comments-that-describe-the-code"
          }
        ],
        "files": [
          "build.gradle.kts"
        ],
        "statements": [
          {
            "state": "amended",
            "text": "`build.gradle.kts` applies both plugins with `alias(libs.plugins.kotlin.multiplatform)` and `alias(libs.plugins.vanniktech.maven.publish)`; check A no longer prints lines 16 and 17, and the resolved graph and the eight publication files are identical to the baseline's. The comment on the `plugins` block says what the module requires, and the comment on the pins names the major.minor of the catalog's `kotlin` version in place of Kotlin 2.4."
          }
        ]
      }
    },
    {
      "id": "kotlin-floor",
      "group": "Code",
      "name": "The Kotlin floor",
      "system": "gradle-build",
      "where": "build.gradle.kts",
      "gap": {
        "kind": "debt",
        "summary": "The Kotlin floor is written twice in the build script. The language and API pin is `KOTLIN_2_2`, and the published `kotlin-stdlib` requirement is a separate string, `2.2.0`.",
        "evidence": [
          "`build.gradle.kts:29` — `val languageFloor = KotlinVersion.KOTLIN_2_2`, the language and API version",
          "`build.gradle.kts:30` — `val stdlibFloor = \"2.2.0\"`, read by `commonMain`'s `api` dependency on `kotlin-stdlib` (`:72`)"
        ],
        "source": "../architecture.md §3.1",
        "link": "../architecture.md#31-this-repository-at-the-baseline"
      },
      "options": [
        {
          "id": "one-floor-version",
          "name": "One catalog version that feeds both the language and API pin and the `kotlin-stdlib` requirement",
          "verdict": "accepted",
          "why": "The Kotlin floor 2.2.0 is both the language and API pin and the published `kotlin-stdlib` requirement, so the catalog holds it once and both settings read it.",
          "source": "../architecture.md §8.2",
          "link": "../architecture.md#82-adoption-verdicts",
          "summary": "`kotlin-floor = \"2.2.0\"` under `[versions]`, read by the library entry `kotlin-stdlib-floor` and, cut to its major.minor, by `KotlinVersion.fromVersion` for `languageVersion` and `apiVersion`."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One catalog version, `kotlin-floor`, is the published `kotlin-stdlib` requirement, read through the library entry `kotlin-stdlib-floor`.",
            "ref": "plan.md#buildgradlekts",
            "excerpt": {
              "ref": "plan.md#buildgradlekts",
              "heading": "`build.gradle.kts`",
              "paragraph": "Nine lines are replaced by nine, in five places; nothing else in the script moves. `stdlibFloor` had one use (`:72`), which the diff replaces, so the variable goes. `webStdlib` (derived from the plugin's own `coreLibrariesVersion`), `kotlin(\"test\")` (versioned by the plugin), `jvmFloor` and the project's `version` carry no catalog version and stay.",
              "hash": "22806abda31b"
            }
          },
          {
            "text": "The language and API pin is the major.minor of that same version, read with `KotlinVersion.fromVersion`.",
            "ref": "plan.md#buildgradlekts",
            "excerpt": {
              "ref": "plan.md#buildgradlekts",
              "heading": "`build.gradle.kts`",
              "paragraph": "Nine lines are replaced by nine, in five places; nothing else in the script moves. `stdlibFloor` had one use (`:72`), which the diff replaces, so the variable goes. `webStdlib` (derived from the plugin's own `coreLibrariesVersion`), `kotlin(\"test\")` (versioned by the plugin), `jvmFloor` and the project's `version` carry no catalog version and stay.",
              "hash": "22806abda31b"
            }
          }
        ],
        "defense": "Two lines become one: the floor is read once from the catalog, its major.minor giving the same `KOTLIN_2_2` the baseline names and the whole version the `kotlin-stdlib` requirement, so the published requirement and the language pin can no longer drift apart.",
        "steps": [
          {
            "id": "2",
            "what": "Read `languageFloor` with `KotlinVersion.fromVersion` from the major.minor of the catalog's `kotlin-floor`, drop `stdlibFloor`, and declare `commonMain`'s `kotlin-stdlib` through `libs.kotlin.stdlib.floor`.",
            "files": [
              "build.gradle.kts"
            ],
            "check": "Check A no longer prints `build.gradle.kts:29` or `:30`; check D's POMs and module files are byte-identical",
            "link": "plan.md#buildgradlekts"
          }
        ],
        "tests": [
          "none: no test is added; check D (the published `kotlin-stdlib` requirement) and check E (both API dumps, compiled at the same language and API version)"
        ],
        "risks": [
          "`KotlinVersion.fromVersion` fails at configuration when the floor is not `major.minor.patch` with a language version Kotlin knows; the catalog's comment states the form (observed: a floor of `2.9.0` failed with `Unknown Kotlin version: 2.9`)"
        ],
        "source": "plan.md Requirements, build.gradle.kts, Risks",
        "link": "plan.md#buildgradlekts"
      },
      "asBuilt": {
        "state": "amended",
        "changes": [
          {
            "what": "The floor's reason moved from the build script's comment to the catalog's comment on `kotlin-floor`, and the script's floors comment names that one catalog version as the language and API pin and common code's `kotlin-stdlib` requirement",
            "why": "The reason for a value belongs beside the value, which now lives in the catalog; a comment that spells out a version would go stale at the next bump",
            "when": "Document step, Reconcile documentation",
            "ref": "final-implementation.md#the-comments-that-name-a-kotlin-version"
          }
        ],
        "files": [
          "build.gradle.kts",
          "gradle/libs.versions.toml"
        ],
        "statements": [
          {
            "state": "amended",
            "text": "`stdlibFloor` is gone: `commonMain` declares `kotlin-stdlib` through `libs.kotlin.stdlib.floor`, read from the catalog's `kotlin-floor`, and the generated POMs and module files are byte-identical (check D). The reason for the floor, the oldest consumers' Kotlin, is stated in the catalog beside `kotlin-floor`, and the line of the script that said so is gone."
          },
          {
            "state": "as-planned",
            "text": "`languageFloor` is `KotlinVersion.fromVersion` over the major.minor of `kotlin-floor`; `checkKotlinAbi` passed with neither API dump rewritten (check E)."
          }
        ]
      }
    },
    {
      "id": "dependency-versions",
      "group": "Code",
      "name": "The dependency versions by source set",
      "system": "gradle-build",
      "where": "build.gradle.kts",
      "gap": {
        "kind": "debt",
        "summary": "Four library dependencies carry literal versions, spread over the source-set blocks of the build script. Each version sits on the line that declares its dependency.",
        "evidence": [
          "`build.gradle.kts:74` — kotlin-logging `8.0.7`, `implementation` in `commonMain`",
          "`build.gradle.kts:82-83` — slf4j-api `2.0.16` (`api`) and commons-io `2.4` (`implementation`) in `jvmMain`",
          "`build.gradle.kts:89` — logback-classic `1.5.13` in `jvmTest`"
        ],
        "source": "../architecture.md §3.1",
        "link": "../architecture.md#31-this-repository-at-the-baseline"
      },
      "options": [
        {
          "id": "library-entries",
          "name": "Library entries under `[libraries]`, each version under `[versions]`, read through the generated `libs` accessors with no value changed",
          "verdict": "accepted",
          "why": "Each dependency keeps its scope and its version, so the publication comparison shows every POM and module file byte-identical. kotlin-logging enters the catalog at 8.0.7, which the version move set first.",
          "source": "../architecture.md §8.2",
          "link": "../architecture.md#82-adoption-verdicts",
          "summary": "`[libraries]` holds `kotlin-logging`, `slf4j-api`, `commons-io` and `logback-classic`, each with its version under `[versions]`, and the source-set blocks declare them through the accessors, `implementation(libs.kotlin.logging)` and alike."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "kotlin-logging, slf4j-api, commons-io and logback-classic are declared through library entries, each version under `[versions]`, in the same source sets and scopes as before.",
            "ref": "plan.md#buildgradlekts",
            "excerpt": {
              "ref": "plan.md#buildgradlekts",
              "heading": "`build.gradle.kts`",
              "paragraph": "Nine lines are replaced by nine, in five places; nothing else in the script moves. `stdlibFloor` had one use (`:72`), which the diff replaces, so the variable goes. `webStdlib` (derived from the plugin's own `coreLibrariesVersion`), `kotlin(\"test\")` (versioned by the plugin), `jvmFloor` and the project's `version` carry no catalog version and stay.",
              "hash": "22806abda31b"
            }
          },
          {
            "text": "No version changes: every generated POM and module file, the resolved dependency graph and both API dumps stay as they are.",
            "ref": "plan.md#the-proof",
            "excerpt": {
              "ref": "plan.md#the-proof",
              "heading": "The proof",
              "paragraph": "Run every command from the repository root, on one machine, in one checkout, in sequence. A klib records absolute source paths, so two checkouts give different klib digests in the module files. `<scratch>` is a directory outside the repository.",
              "hash": "e39fd125571b"
            }
          }
        ],
        "defense": "Four dependency lines in three source-set blocks take their library entries, each in the same source set and scope, with their comments kept. Every coordinate and version is the baseline's, so the resolved graph and the published files stay as they are.",
        "steps": [
          {
            "id": "2",
            "what": "Declare kotlin-logging in `commonMain`, slf4j-api and commons-io in `jvmMain` and logback-classic in `jvmTest` through their library entries, in the same scopes.",
            "files": [
              "build.gradle.kts"
            ],
            "check": "Check A no longer prints `:74`, `:82`, `:83` or `:89`",
            "link": "plan.md#buildgradlekts"
          },
          {
            "id": "3",
            "what": "Compare the resolved graph, the eight publication files, both API dumps and the Yarn lock with the readings taken before the edit.",
            "files": [],
            "check": "Checks C, D and E: no diff, and `checkKotlinAbi` passes with neither dump rewritten",
            "link": "plan.md#the-proof"
          }
        ],
        "tests": [
          "none: no test is added and no suite is run for it, as no code of the module changes; checks C, D and E of the proof"
        ],
        "risks": [
          "The README's Logging section names kotlin-logging 8.0.7 in prose; it is not a build input, so a later bump moves the catalog entry and that sentence together",
          "The comparison holds on one machine and one path: two checkouts differ in klib digests, so both sides are built in the same checkout, in sequence"
        ],
        "source": "plan.md Requirements, build.gradle.kts, The proof, Risks",
        "link": "plan.md#the-proof"
      },
      "asBuilt": {
        "state": "amended",
        "changes": [
          {
            "what": "The comments on the dependencies were reworded: kotlin-logging's version comment, in the catalog, names it the organization's one kotlin-logging version, exact and never a range; the comment above the dependency quotes `api(libs.slf4j.api)`",
            "why": "A comment that names a declaration quotes it as the code now writes it, and \"exact, never a range\" had no reason beside it",
            "when": "Document step, Reconcile documentation",
            "ref": "final-implementation.md#the-comments-that-name-a-kotlin-version"
          }
        ],
        "files": [
          "build.gradle.kts",
          "gradle/libs.versions.toml"
        ],
        "statements": [
          {
            "state": "amended",
            "text": "kotlin-logging in `commonMain`, slf4j-api and commons-io in `jvmMain` and logback-classic in `jvmTest` are declared through their library entries, in the same scopes; check A no longer prints lines 74, 82, 83 or 89. The comment on kotlin-logging's version is in the catalog, and the comment above the kotlin-logging dependency quotes `api(libs.slf4j.api)`, the declaration as the script now writes it."
          },
          {
            "state": "as-planned",
            "text": "No version changed: the 986-line dependency graph and the eight publication files are identical to the baseline's (checks C and D), and both API dumps and the Yarn lock are unchanged (check E)."
          }
        ]
      }
    },
    {
      "id": "readme-build-test",
      "group": "Documents",
      "name": "The README's Build & test section",
      "system": "gradle-build",
      "where": "README.md",
      "gap": {
        "kind": "debt",
        "summary": "The Build & test section does not say where the build's versions live. Its one instruction for a version bump names the Yarn lock, not the place the version is changed.",
        "evidence": [
          "`README.md:75-104` — the Build & test section, with no word on where versions are kept",
          "`README.md:99` — \"After a Kotlin Gradle plugin bump, run `./gradlew kotlinUpgradeYarnLock` and commit `kotlin-js-store/`.\""
        ],
        "source": "../architecture.md §8.1",
        "link": "../architecture.md#81-this-repository"
      },
      "options": [
        {
          "id": "same-change",
          "name": "Say in Build & test where the versions live, in the same change",
          "verdict": "accepted",
          "why": "Each unit updates what it makes untrue in the README in the same change; this unit and the convention-plugins unit own Build & test, for where versions and shared configuration live.",
          "source": "../architecture.md §8.1",
          "link": "../architecture.md#81-this-repository",
          "summary": "`README.md:99`, the sentence about a Kotlin Gradle plugin bump, becomes a paragraph that says the versions live in the catalog, names the resolver's version in `settings.gradle.kts` as the one exception, and keeps the Yarn lock instruction, naming the catalog's `kotlin` entry."
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README's Build & test section says that dependency and plugin versions live in `gradle/libs.versions.toml`, and names the toolchain resolver's version in `settings.gradle.kts` as the one exception.",
            "ref": "plan.md#documentation-impact",
            "excerpt": {
              "ref": "plan.md#documentation-impact",
              "heading": "Documentation impact",
              "paragraph": "Level 1 (the catalog's comments, the build script's comments), level 3 (README, CHANGELOG, this plan) and, through generated files only, level 4. Level 2 is untouched: no declaration or KDoc changes.",
              "hash": "03c915b0c6c2"
            }
          }
        ],
        "defense": "Documentation only: one sentence of the Build & test section becomes a paragraph that says where the versions live and keeps the instruction it held. Nothing else in the README changes.",
        "steps": [
          {
            "id": "2",
            "what": "Replace `README.md:99`, the sentence about a Kotlin Gradle plugin bump, with the paragraph the plan gives.",
            "files": [
              "README.md"
            ],
            "check": "Check F lists `README.md` in the change set",
            "link": "plan.md#documentation-impact"
          }
        ],
        "tests": [
          "none: documentation"
        ],
        "risks": [
          "The sentence that names the resolver as the exception is dropped by `java-floor` (#23), which removes the resolver"
        ],
        "source": "plan.md Documentation impact",
        "link": "plan.md#documentation-impact"
      },
      "asBuilt": {
        "state": "amended",
        "files": [
          "README.md"
        ],
        "statements": [
          {
            "state": "amended",
            "text": "In Build & test, a paragraph stands in place of the sentence about a Kotlin Gradle plugin bump (`README.md:99`): dependency and plugin versions live in `gradle/libs.versions.toml` and the build scripts read them from it, the toolchain resolver's plugin version in `settings.gradle.kts` is the one exception, because a settings file cannot use a catalog's plugins, and the Yarn lock instruction stays, naming the catalog's `kotlin` entry.",
            "ref": "final-implementation.md#1-what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#1-what-was-built",
              "heading": "1. What was built",
              "paragraph": "Three build files changed or were added, and two documents, each as `plan.md` gives it except where section 2 says otherwise.",
              "hash": "30837dc6b13c"
            }
          }
        ],
        "changes": [
          {
            "what": "The paragraph gives the resolver's reason as Gradle documents it, that a settings file cannot use a catalog's plugins, where the plan's paragraph said it cannot read a catalog",
            "why": "The README words the reason as the build's comments do, and those follow Gradle's documentation: the resolver is a settings plugin",
            "when": "Document step, Reconcile documentation",
            "ref": "final-implementation.md#the-reason-the-resolvers-version-stays-outside-the-catalog"
          }
        ]
      }
    },
    {
      "id": "changelog",
      "group": "Documents",
      "name": "The CHANGELOG entry",
      "system": "gradle-build",
      "where": "CHANGELOG.md",
      "gap": {
        "kind": "missing",
        "summary": "`CHANGELOG.md`'s `[Unreleased]` section has no entry for this change. It holds the entries of #26 and #20 only.",
        "evidence": [
          "`CHANGELOG.md:7-16` — `[Unreleased]`, with two entries under `Changed` (Issues #26 and #20)"
        ],
        "source": "plan.md Documentation impact",
        "link": "plan.md#documentation-impact"
      },
      "options": [
        {
          "id": "unreleased-entry",
          "name": "Add this change's entry under `[Unreleased]`, `Changed`, after the existing two",
          "verdict": "accepted",
          "why": "Every landing records its entry. This one is about the build, so it says that nothing a consumer reads changes.",
          "source": "plan.md Documentation impact",
          "link": "plan.md#documentation-impact"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One entry under `[Unreleased]`, `Changed`, after the existing two, says that the build keeps every dependency and plugin version in `gradle/libs.versions.toml` and that no version, published file or API dump changes.",
            "ref": "plan.md#documentation-impact",
            "excerpt": {
              "ref": "plan.md#documentation-impact",
              "heading": "Documentation impact",
              "paragraph": "Level 1 (the catalog's comments, the build script's comments), level 3 (README, CHANGELOG, this plan) and, through generated files only, level 4. Level 2 is untouched: no declaration or KDoc changes.",
              "hash": "03c915b0c6c2"
            }
          }
        ],
        "defense": "Documentation only: a third bullet under `[Unreleased]`, `Changed`, in the layout of the first two.",
        "steps": [
          {
            "id": "2",
            "what": "Add this change's entry under `[Unreleased]`, `Changed`, after the existing two.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "Check F lists `CHANGELOG.md` in the change set",
            "link": "plan.md#documentation-impact"
          }
        ],
        "tests": [
          "none: documentation"
        ],
        "risks": [],
        "source": "plan.md Requirements, Documentation impact",
        "link": "plan.md#documentation-impact"
      },
      "asBuilt": {
        "state": "as-planned",
        "files": [
          "CHANGELOG.md"
        ],
        "changes": [],
        "statements": [
          {
            "state": "as-planned",
            "text": "The third bullet under `[Unreleased]`, `Changed`, after those of #26 and #20, says that the build keeps the version of every dependency and plugin in `gradle/libs.versions.toml` in place of literals in `build.gradle.kts`, and that no version, published file or API dump changes.",
            "ref": "final-implementation.md#1-what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#1-what-was-built",
              "heading": "1. What was built",
              "paragraph": "Three build files changed or were added, and two documents, each as `plan.md` gives it except where section 2 says otherwise.",
              "hash": "30837dc6b13c"
            }
          }
        ]
      }
    },
    {
      "id": "toolchain-resolver-version",
      "group": "Left for later",
      "name": "The toolchain resolver's version",
      "system": "gradle-build",
      "where": "settings.gradle.kts",
      "gap": {
        "kind": "debt",
        "summary": "The foojay toolchain resolver is applied in the settings file with a literal version. A settings file cannot use a catalog alias, so this version cannot simply move into the catalog.",
        "evidence": [
          "`settings.gradle.kts:2` — `id(\"org.gradle.toolchains.foojay-resolver-convention\") version \"1.0.0\"`",
          "`research/build-logic-and-version-catalog.md` §3.2 — a catalog entry cannot be used in settings"
        ],
        "source": "../research/build-logic-and-version-catalog.md §3.2",
        "link": "../research/build-logic-and-version-catalog.md#32-the-catalog-and-build-logic-consensus--practice"
      },
      "options": [
        {
          "id": "literal-until-java-floor",
          "name": "Keep the literal in `settings.gradle.kts` until the Java floor unit removes the resolver",
          "verdict": "accepted",
          "why": "A settings file cannot read the catalog. With no toolchain requested after the Java floor unit, the resolver has nothing to provide and goes, and with it the one version outside the catalog.",
          "source": "../architecture.md §8.2",
          "link": "../architecture.md#82-adoption-verdicts"
        },
        {
          "id": "settings-convention",
          "name": "A catalog entry for the resolver, applied through a precompiled settings plugin in `build-logic`",
          "verdict": "declined",
          "why": "It keeps a resolver the Java floor findings drop altogether: with no toolchain requested, the resolver has nothing to provision.",
          "wins": "If the build kept requesting a toolchain.",
          "source": "../research/README.md, Build structure",
          "link": "../research/README.md#build-structure-convention-plugins-and-the-version-catalog"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The toolchain resolver's version stays a literal in `settings.gradle.kts`, because a settings file cannot read a catalog, until the Java floor unit removes the resolver.",
            "ref": "plan.md#not-in-this-fix",
            "excerpt": {
              "ref": "plan.md#not-in-this-fix",
              "heading": "Not in this fix",
              "paragraph": "The toolchain resolver's version. A settings file cannot read a catalog, so it stays a literal in `settings.gradle.kts` until `java-floor` (#23) removes the resolver. · Entries for what the build does not use yet. An entry no script reads is not a version of the build: the Dokka version and plugin alias arrive with `convention-plugins` (#25), and the Kotlin/JVM plugin alias with `module-split` (#21). · The Java floor (`jvmFloor`), which is a property of the output and not the version of a dependency; the project's own version, which `convention-plugins` moves to `gradle.properties`; the …",
              "hash": "1e5999d190fe"
            }
          }
        ],
        "defense": "Left as a literal, with one comment line above it that says why: a settings file cannot read a catalog. The Java floor unit (#23) removes the resolver, and with it the last version outside the catalog.",
        "steps": [
          {
            "id": "2",
            "what": "Add one comment line above the resolver's plugin line saying why its version stays outside the catalog; the line itself stays.",
            "files": [
              "settings.gradle.kts"
            ],
            "check": "Check A prints the resolver's line as one of the two permitted; `git diff --stat` shows `settings.gradle.kts` at one line added",
            "link": "plan.md#settingsgradlekts"
          }
        ],
        "tests": [],
        "risks": [],
        "source": "plan.md Not in this fix, settings.gradle.kts",
        "link": "plan.md#settingsgradlekts"
      },
      "asBuilt": {
        "state": "amended",
        "changes": [
          {
            "what": "The comment above the resolver, and the catalog's header comment, give the reason as Gradle documents it: a settings file cannot use a catalog's plugins, where the plan said it cannot read a catalog",
            "why": "Gradle's documentation says a plugin declared in a catalog cannot be used in a settings file or a settings plugin, and the resolver is a settings plugin; \"cannot read a catalog\" says more than the documentation does. The verdict stands",
            "when": "Document step, Reconcile documentation",
            "ref": "final-implementation.md#the-reason-the-resolvers-version-stays-outside-the-catalog"
          }
        ],
        "files": [
          "settings.gradle.kts"
        ],
        "statements": [
          {
            "state": "amended",
            "text": "The resolver's `version \"1.0.0\"` stays a literal in `settings.gradle.kts`, now on line 3 under one new comment line that says it is the one plugin version kept outside the catalog because a settings file cannot use a catalog's plugins; check A prints it as one of the two permitted lines.",
            "ref": "final-implementation.md#the-reason-the-resolvers-version-stays-outside-the-catalog",
            "excerpt": {
              "ref": "final-implementation.md#the-reason-the-resolvers-version-stays-outside-the-catalog",
              "heading": "The reason the resolver's version stays outside the catalog",
              "paragraph": "Plan: Not in this fix, first bullet (`:47`): \"A settings file cannot read a catalog\"; the header comment of the catalog (`:77-79`) and the comment above the resolver in `settings.gradle.kts` (`:162`), both in Fix, which say the same. · What differs: both comments give the limit as Gradle documents it: a settings file cannot use a catalog's plugins. The settings comment also says \"plugin version\" where the plan's said \"version\". The paragraph that the plan's Documentation impact gives for the README words the reason as the comments do. · Why: Gradle's documentation says that a plugin declared …",
              "hash": "b52ba356b65a"
            }
          }
        ]
      }
    },
    {
      "id": "java-floor-constant",
      "group": "Left for later",
      "name": "The Java floor constant",
      "system": "gradle-build",
      "where": "build.gradle.kts",
      "gap": {
        "kind": "debt",
        "summary": "The Java floor, `17`, is a literal beside the versions in the build script. It is a property of the output, not the version of a dependency.",
        "evidence": [
          "`build.gradle.kts:31` — `val jvmFloor = 17`, which feeds `jvmToolchain`, `jvmTarget` and the `TargetJvmVersion` attribute"
        ],
        "source": "../architecture.md §3.1",
        "link": "../architecture.md#31-this-repository-at-the-baseline"
      },
      "options": [
        {
          "id": "not-a-catalog-entry",
          "name": "Not a catalog entry: the convention plugins move the constant, and the Java floor unit changes what it drives",
          "verdict": "accepted",
          "why": "The catalog holds the versions of dependencies and plugins; the floor is a property of the output.",
          "source": "../architecture.md §8.2",
          "link": "../architecture.md#82-adoption-verdicts"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "`jvmFloor` stays a constant in `build.gradle.kts` with no catalog entry, because the floor is a property of the output and not the version of a dependency.",
            "ref": "plan.md#not-in-this-fix",
            "excerpt": {
              "ref": "plan.md#not-in-this-fix",
              "heading": "Not in this fix",
              "paragraph": "The toolchain resolver's version. A settings file cannot read a catalog, so it stays a literal in `settings.gradle.kts` until `java-floor` (#23) removes the resolver. · Entries for what the build does not use yet. An entry no script reads is not a version of the build: the Dokka version and plugin alias arrive with `convention-plugins` (#25), and the Kotlin/JVM plugin alias with `module-split` (#21). · The Java floor (`jvmFloor`), which is a property of the output and not the version of a dependency; the project's own version, which `convention-plugins` moves to `gradle.properties`; the …",
              "hash": "1e5999d190fe"
            }
          }
        ],
        "defense": "Left in `build.gradle.kts` as it is: the catalog holds the versions of dependencies and plugins, and `jvmFloor` is a property of the output. The convention plugins move the constant later.",
        "tests": [],
        "risks": [],
        "source": "plan.md Not in this fix, build.gradle.kts",
        "link": "plan.md#not-in-this-fix"
      },
      "asBuilt": {
        "state": "as-planned",
        "changes": [],
        "statements": [
          {
            "state": "as-planned",
            "text": "`jvmFloor` stays `17` in `build.gradle.kts`, with no catalog entry: the nine lines the change replaces leave it untouched."
          }
        ]
      }
    },
    {
      "id": "group-and-version",
      "group": "Left for later",
      "name": "The group and the project version",
      "system": "gradle-build",
      "where": "build.gradle.kts",
      "gap": {
        "kind": "debt",
        "summary": "The group and the project's own version are set in the build script. They are the library's coordinates, not the version of a dependency or a plugin.",
        "evidence": [
          "`build.gradle.kts:20-21` — `group = \"io.github.spartanlaboratories\"` and `version = \"3.0.0\"`"
        ],
        "source": "../architecture.md §8.2",
        "link": "../architecture.md#82-adoption-verdicts"
      },
      "options": [
        {
          "id": "gradle-properties-later",
          "name": "Moved to `gradle.properties` by the convention-plugins unit, where every module reads them",
          "verdict": "accepted",
          "why": "The catalog does not own the project's own version; the move belongs with the shared configuration that several modules read.",
          "source": "../architecture.md §8.2",
          "link": "../architecture.md#82-adoption-verdicts"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The group and the project's own version stay in `build.gradle.kts`, and the convention-plugins unit moves them to `gradle.properties`.",
            "ref": "plan.md#not-in-this-fix",
            "excerpt": {
              "ref": "plan.md#not-in-this-fix",
              "heading": "Not in this fix",
              "paragraph": "The toolchain resolver's version. A settings file cannot read a catalog, so it stays a literal in `settings.gradle.kts` until `java-floor` (#23) removes the resolver. · Entries for what the build does not use yet. An entry no script reads is not a version of the build: the Dokka version and plugin alias arrive with `convention-plugins` (#25), and the Kotlin/JVM plugin alias with `module-split` (#21). · The Java floor (`jvmFloor`), which is a property of the output and not the version of a dependency; the project's own version, which `convention-plugins` moves to `gradle.properties`; the …",
              "hash": "1e5999d190fe"
            }
          }
        ],
        "defense": "Left in `build.gradle.kts`: the project's own `version = \"3.0.0\"` is one of the two literals check A permits afterwards, and `README.md:115` stays true until the convention-plugins unit moves it to `gradle.properties`.",
        "tests": [],
        "risks": [],
        "source": "plan.md Not in this fix, Documentation impact",
        "link": "plan.md#not-in-this-fix"
      },
      "asBuilt": {
        "state": "as-planned",
        "changes": [],
        "statements": [
          {
            "state": "as-planned",
            "text": "The group and the project's `version = \"3.0.0\"` stay in `build.gradle.kts`; the version line is one of the two check A permits afterwards."
          }
        ]
      }
    },
    {
      "id": "wrapper-and-ci-versions",
      "group": "Left for later",
      "name": "The Gradle version and the CI workflow's versions",
      "system": "gradle-build",
      "where": "gradle/wrapper/gradle-wrapper.properties, .github/workflows/Build.yml",
      "gap": {
        "kind": "debt",
        "summary": "Two version sources sit outside the build script. The wrapper names Gradle 9.0.0, and the CI workflow names its action versions and JDK 17.",
        "evidence": [
          "`gradle/wrapper/gradle-wrapper.properties:4` — the distribution `gradle-9.0.0-bin.zip`",
          "`.github/workflows/Build.yml:9-16` — `actions/checkout@v7`, `actions/setup-java@v6` with Temurin 17, `gradle/actions/setup-gradle@v6`"
        ],
        "source": "../architecture.md §8.2",
        "link": "../architecture.md#82-adoption-verdicts"
      },
      "options": [
        {
          "id": "left-where-they-are",
          "name": "Left where they are",
          "verdict": "accepted",
          "why": "The wrapper owns the Gradle version, and a workflow cannot read the catalog. CI's JDK 17 is the floor JDK on purpose and moves together with the Java floor constant.",
          "source": "../architecture.md §8.2",
          "link": "../architecture.md#82-adoption-verdicts"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The wrapper's Gradle version and the workflow's action and JDK versions stay where they are: the wrapper owns the first, and a workflow cannot read a catalog.",
            "ref": "plan.md#not-in-this-fix",
            "excerpt": {
              "ref": "plan.md#not-in-this-fix",
              "heading": "Not in this fix",
              "paragraph": "The toolchain resolver's version. A settings file cannot read a catalog, so it stays a literal in `settings.gradle.kts` until `java-floor` (#23) removes the resolver. · Entries for what the build does not use yet. An entry no script reads is not a version of the build: the Dokka version and plugin alias arrive with `convention-plugins` (#25), and the Kotlin/JVM plugin alias with `module-split` (#21). · The Java floor (`jvmFloor`), which is a property of the output and not the version of a dependency; the project's own version, which `convention-plugins` moves to `gradle.properties`; the …",
              "hash": "1e5999d190fe"
            }
          }
        ],
        "defense": "Left as they are: the wrapper owns the Gradle version, and a workflow cannot read a catalog. The change set holds neither file.",
        "tests": [],
        "risks": [],
        "source": "plan.md Not in this fix, What does not change",
        "link": "plan.md#what-does-not-change"
      },
      "asBuilt": {
        "state": "as-planned",
        "changes": [],
        "statements": [
          {
            "state": "as-planned",
            "text": "The wrapper and the CI workflow are unchanged: check F lists only the two build scripts and the new catalog, besides the plan folder and the generated board files."
          }
        ]
      }
    },
    {
      "id": "literal-guard",
      "group": "Left for later",
      "name": "A committed guard against a future literal",
      "system": "gradle-build",
      "where": "build.gradle.kts, settings.gradle.kts",
      "gap": {
        "kind": "risk",
        "summary": "Nothing committed stops a version literal from coming back into the build scripts. No named test set holds a check of them: the tests are tests of the library's behaviour, compiled in its source sets.",
        "evidence": [
          "`src/commonTest/`, `src/jvmTest/` — no test reads `build.gradle.kts` or `settings.gradle.kts` at the baseline"
        ],
        "source": "plan.md Regression test",
        "link": "plan.md#why-no-test-class-is-added"
      },
      "options": [
        {
          "id": "proof-step-only",
          "name": "No committed guard: the literal scan is a step of this change's proof",
          "verdict": "accepted",
          "why": "Nothing observable differs, so no assertion in a named test set can fail today. The scan proves the move once, red at the baseline and green after.",
          "source": "plan.md Why no test class is added",
          "link": "plan.md#why-no-test-class-is-added"
        },
        {
          "id": "build-script-test",
          "name": "A test in a named test set that scans the build scripts",
          "verdict": "declined",
          "why": "It would break when the convention-plugins and module-split units split and move the scripts, and one that pinned the catalog's values would write each version a second time.",
          "source": "plan.md Why no test class is added",
          "link": "plan.md#why-no-test-class-is-added"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "No committed guard against a future literal is added: no named test set owns a check of the build scripts, and the literal scan stays a step of this change's proof.",
            "ref": "plan.md#not-in-this-fix",
            "excerpt": {
              "ref": "plan.md#not-in-this-fix",
              "heading": "Not in this fix",
              "paragraph": "The toolchain resolver's version. A settings file cannot read a catalog, so it stays a literal in `settings.gradle.kts` until `java-floor` (#23) removes the resolver. · Entries for what the build does not use yet. An entry no script reads is not a version of the build: the Dokka version and plugin alias arrive with `convention-plugins` (#25), and the Kotlin/JVM plugin alias with `module-split` (#21). · The Java floor (`jvmFloor`), which is a property of the output and not the version of a dependency; the project's own version, which `convention-plugins` moves to `gradle.properties`; the …",
              "hash": "1e5999d190fe"
            }
          }
        ],
        "defense": "Left for later: the guard has no home among the named test sets, and the scripts it would scan are split and moved by the next build units.",
        "tests": [],
        "risks": [],
        "source": "plan.md Not in this fix, Regression test",
        "link": "plan.md#regression-test"
      },
      "asBuilt": {
        "state": "as-planned",
        "changes": [],
        "statements": [
          {
            "state": "as-planned",
            "text": "No guard was added: the change set holds no test, and the literal scan ran as check A of the proof, red at the baseline with ten lines and green after with two."
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "Nothing a consumer reads changes: every generated POM and module file is byte-identical, the jars and klibs with them, the resolved dependency graph and both API dumps are unchanged, and no version moves. What changes is where the build keeps its versions: one catalog, whose entry names the later build units read.",
    "release": {
      "bump": "none",
      "version": null,
      "note": "No version moves: the integration branch carries the unreleased `3.0.0`, which is released once, at the release landing."
    },
    "none": null,
    "downstream": [
      {
        "who": "The published artifacts",
        "kind": "artifact",
        "effect": "none",
        "summary": "Every publication's POM and Gradle module file is byte-identical to the baseline's, so the dependencies, their versions and the artifacts' digests a consumer resolves are the same.",
        "system": "gradle-build",
        "link": "plan.md#the-proof"
      },
      {
        "who": "The later build units `convention-plugins` (#25), `module-split` (#21) and `java-floor` (#23)",
        "kind": "system",
        "effect": "additive",
        "summary": "They build on the catalog by its entry names: #25 brings it into `build-logic` and adds the Dokka entries, #21 adds the Kotlin/JVM plugin alias, and #23 removes the resolver, the one version left outside it. Renaming an entry touches each reader.",
        "system": "version-catalog",
        "link": "plan.md#what-later-units-read"
      }
    ],
    "adaptation": [],
    "api": [],
    "conversion": [],
    "source": "final-implementation.md",
    "link": "final-implementation.md#3-measurements",
    "dump": {
      "computed": {
        "base": "391938e",
        "merge": "1f95fd8",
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
    },
    "changes": []
  },
  "tests": {
    "updated": "2026-12-05T13:09:23Z",
    "added": [],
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
  "notes": {
    "corrections": [
      {
        "what": "The sizing was recorded at 2026-12-05 12:28:55 UTC: The run was sized at 12:20:40Z by its own clock; the first send of the event failed on a stale address of the team and reached it only on the resend, so the arrival time replaced the reading. It is recorded at 12:20:40 UTC; the run's start, the visits it bounds (plan, sizing) and #7's record of it move with it.",
        "when": "2026-12-05",
        "retime": {
          "event": "sized",
          "from": "2026-12-05T12:28:55Z",
          "to": "2026-12-05T12:20:40Z"
        }
      }
    ]
  },
  "issueBoards": {
    "20": "../20-jvm-logging/dashboard.html",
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
