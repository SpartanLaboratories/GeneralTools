/* board.js: board.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit board.json and re-embed. */
window.dashboardLive&&window.dashboardLive("board",
{
  "schema": "work-board/1",
  "repo": "SpartanLaboratories/GeneralTools",
  "generated": "2026-12-04T05:12:30Z",
  "asOf": "2026-12-04",
  "tree": {
    "ref": "fix/issue-26-depend-on-kotlin-logging-8-0-7",
    "sha": "91d893f"
  },
  "links": {
    "repoBoard": "../dashboards/index.html"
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
    },
    {
      "slug": "version-catalog",
      "name": "Version catalog",
      "slot": 1,
      "top": "Gradle build",
      "status": "planned",
      "board": null
    },
    {
      "slug": "build-logic",
      "name": "Build logic",
      "slot": 1,
      "top": "Gradle build",
      "status": "planned",
      "board": null
    },
    {
      "slug": "java-floor",
      "name": "Java floor",
      "slot": 1,
      "top": "Gradle build",
      "status": "planned",
      "board": null
    },
    {
      "slug": "module-layout-and-published-shape",
      "name": "Module layout and published shape",
      "slot": 1,
      "top": "Gradle build",
      "status": "planned",
      "board": null
    },
    {
      "slug": "test-suite",
      "name": "Test suite",
      "slot": 9,
      "top": "Test suite",
      "status": "built",
      "board": "docs/dashboards/test-suite/index.html"
    },
    {
      "slug": "publication-proof-and-release-set",
      "name": "Publication proof and release set",
      "slot": 1,
      "top": "Gradle build",
      "status": "planned",
      "board": null
    },
    {
      "slug": "misc-helpers",
      "name": "Misc helpers",
      "slot": 7,
      "top": "Misc helpers",
      "status": "built",
      "board": "docs/dashboards/misc-helpers/index.html"
    },
    {
      "slug": "desktop-edge",
      "name": "Desktop edge",
      "slot": 8,
      "top": "Desktop edge",
      "status": "built",
      "board": "docs/dashboards/desktop-edge/index.html"
    },
    {
      "slug": "geometry-queries",
      "name": "Geometry queries",
      "slot": 5,
      "top": "Geometry queries",
      "status": "built",
      "board": "docs/dashboards/geometry-queries/index.html"
    },
    {
      "slug": "color",
      "name": "Color",
      "slot": 6,
      "top": "Color",
      "status": "built",
      "board": "docs/dashboards/color/index.html"
    },
    {
      "slug": "geometry-value-core",
      "name": "Geometry value core",
      "slot": 3,
      "top": "Geometry value core",
      "status": "built",
      "board": "docs/dashboards/geometry-value-core/index.html"
    },
    {
      "slug": "box-model",
      "name": "Box model",
      "slot": 4,
      "top": "Box model",
      "status": "built",
      "board": "docs/dashboards/box-model/index.html"
    }
  ],
  "groups": [
    {
      "key": "7",
      "issue": 7,
      "title": "Make GeneralTools Kotlin Multiplatform (Color and geometry usable from common code)",
      "board": "7-kotlin-multiplatform/dashboard.html"
    }
  ],
  "rows": [
    {
      "issue": 7,
      "title": "Make GeneralTools Kotlin Multiplatform (Color and geometry usable from common code)",
      "state": "OPEN",
      "created": "2026-10-07",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 4,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": "7-kotlin-multiplatform/dashboard.html",
      "folder": "7-kotlin-multiplatform/",
      "branch": null,
      "system": null,
      "step": "implementation",
      "detail": "0 of 8 units landed; #26 complete, awaiting its landing; #20 up next.",
      "since": "2026-12-04T04:14:15Z",
      "updated": "2026-12-04T04:52:25Z",
      "qa": [],
      "qaMax": 3,
      "status": "building",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "planned",
        "landed": 0,
        "total": 8
      },
      "active": false,
      "chain": {
        "total": 8,
        "landed": 0,
        "dropped": 0,
        "deferred": 0,
        "left": 0,
        "planned": false,
        "done": false,
        "current": [
          {
            "issue": 26,
            "slug": "kotlin-logging-version",
            "step": "document"
          }
        ],
        "next": {
          "issue": 20,
          "slug": "jvm-logging",
          "blockedBy": [
            {
              "issue": 26
            }
          ]
        },
        "units": [
          {
            "n": 1,
            "issue": 26,
            "name": "kotlin-logging 8.0.7",
            "state": "current"
          },
          {
            "n": 2,
            "issue": 20,
            "name": "kotlin-logging in the JVM sources",
            "state": "todo"
          },
          {
            "n": 3,
            "issue": 24,
            "name": "Version catalog",
            "state": "todo"
          },
          {
            "n": 4,
            "issue": 25,
            "name": "Convention plugins and Dokka javadoc jars",
            "state": "todo"
          },
          {
            "n": 5,
            "issue": 23,
            "name": "Java floor 17, guarded in check",
            "state": "todo"
          },
          {
            "n": 6,
            "issue": 21,
            "name": "Module split: core, desktop and the umbrella",
            "state": "todo"
          },
          {
            "n": 7,
            "issue": 30,
            "name": "Review of the seven built units",
            "state": "todo"
          },
          {
            "n": 8,
            "issue": 31,
            "name": "Release 3.0.0",
            "state": "todo"
          }
        ]
      },
      "systemName": "Failure and logging seam, Gradle build, Test suite",
      "run": null,
      "group": "7",
      "order": 0
    },
    {
      "issue": 26,
      "title": "Depend on kotlin-logging 8.0.7",
      "state": "OPEN",
      "created": "2026-11-21",
      "parent": 7,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 31,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 24,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 20,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": "7-kotlin-multiplatform/26-kotlin-logging-version/dashboard.html",
      "folder": "7-kotlin-multiplatform/26-kotlin-logging-version/",
      "branch": "fix/issue-26-depend-on-kotlin-logging-8-0-7",
      "system": "gradle-build",
      "step": "document",
      "detail": "Document: 4 of 6 tasks done; State boards current.",
      "since": "2026-12-04T04:52:25Z",
      "updated": "2026-12-04T05:04:32Z",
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
      "status": "complete",
      "fixOf": null,
      "landed": null,
      "reconciliation": null,
      "active": true,
      "systemName": "Gradle build",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-04T04:14:15Z",
            "to": "2026-12-04T04:41:01Z",
            "ms": 1606000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-04T04:41:01Z",
            "to": "2026-12-04T04:42:29Z",
            "ms": 88000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-04T04:42:29Z",
            "to": "2026-12-04T04:44:27Z",
            "ms": 118000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 50,
            "from": "2026-12-04T04:44:27Z",
            "to": "2026-12-04T04:52:25Z",
            "ms": 478000
          }
        ],
        "activeMs": 2290000,
        "untimed": 1,
        "rows": 3,
        "asBuilt": {
          "as-planned": 3
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "approved",
            "at": "2026-12-04T04:52:25Z",
            "findings": {
              "test": 0,
              "code": 0
            },
            "route": null
          }
        ],
        "sized": "2026-12-04T04:14:15Z",
        "merged": null
      },
      "group": "7",
      "order": 1
    },
    {
      "issue": 20,
      "title": "Log through kotlin-logging in the JVM sources as well (MiscJvm.kt, UserActions.kt)",
      "state": "OPEN",
      "created": "2026-11-11",
      "parent": 7,
      "waitsOn": [
        {
          "issue": 26,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 31,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 21,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "failure-and-logging-seam",
      "step": null,
      "detail": "Not started; maps to the existing issue #20.",
      "qa": [],
      "qaMax": null,
      "status": "next",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "next": true,
      "blockedBy": [
        {
          "issue": 26
        }
      ],
      "systemName": "Failure and logging seam",
      "run": null,
      "group": "7",
      "order": 2
    },
    {
      "issue": 24,
      "title": "Keep dependency and plugin versions in a version catalog",
      "state": "OPEN",
      "created": "2026-11-21",
      "parent": 7,
      "waitsOn": [
        {
          "issue": 26,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 31,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 25,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "version-catalog",
      "step": null,
      "detail": "Not started; maps to the existing issue #24.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Version catalog",
      "run": null,
      "group": "7",
      "order": 3
    },
    {
      "issue": 25,
      "title": "Keep the shared build configuration in convention plugins",
      "state": "OPEN",
      "created": "2026-11-21",
      "parent": 7,
      "waitsOn": [
        {
          "issue": 24,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 31,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 23,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "build-logic",
      "step": null,
      "detail": "Not started; maps to the existing issue #25.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Build logic",
      "run": null,
      "group": "7",
      "order": 4
    },
    {
      "issue": 23,
      "title": "Set the Java floor apart from the toolchain and guard it in check",
      "state": "OPEN",
      "created": "2026-11-21",
      "parent": 7,
      "waitsOn": [
        {
          "issue": 25,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 31,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 21,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "java-floor",
      "step": null,
      "detail": "Not started; maps to the existing issue #23.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Java floor",
      "run": null,
      "group": "7",
      "order": 5
    },
    {
      "issue": 21,
      "title": "Split the multiplatform build into a core module and a module per device family before 3.0.0 ships",
      "state": "OPEN",
      "created": "2026-11-11",
      "parent": 7,
      "waitsOn": [
        {
          "issue": 23,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 20,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 31,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 30,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "module-layout-and-published-shape",
      "step": null,
      "detail": "Not started; maps to the existing issue #21, with #17 folded in.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Module layout and published shape",
      "run": null,
      "group": "7",
      "order": 6
    },
    {
      "issue": 30,
      "title": "Review the seven built units of 3.0.0 against the test sets, their plans and the documentation standard",
      "state": "OPEN",
      "created": "2026-11-23",
      "parent": 7,
      "waitsOn": [
        {
          "issue": 21,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 31,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "test-suite",
      "step": null,
      "detail": "Filed as #30; its run has not started. It starts once #21 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Test suite",
      "run": null,
      "group": "7",
      "order": 7
    },
    {
      "issue": 31,
      "title": "Release GeneralTools 3.0.0",
      "state": "OPEN",
      "created": "2026-11-23",
      "parent": 7,
      "waitsOn": [
        {
          "issue": 30,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 21,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 23,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 25,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 24,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 20,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 26,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "publication-proof-and-release-set",
      "step": null,
      "detail": "Filed as #31; its run has not started. It starts once #26, #20, #24, #25, #23, #21 and #30 have landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "Publication proof and release set",
      "run": null,
      "group": "7",
      "order": 8
    }
  ],
  "roadmap": [
    {
      "issue": 7,
      "title": "Make GeneralTools Kotlin Multiplatform (Color and geometry usable from common code)",
      "state": "OPEN",
      "board": "7-kotlin-multiplatform/dashboard.html",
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
    {
      "issue": 21,
      "title": "Split the multiplatform build into a core module and a module per device family before 3.0.0 ships",
      "state": "OPEN",
      "board": null,
      "items": [
        {
          "issue": 17,
          "title": "Make the root GeneralTools artifact usable from plain Maven",
          "state": "OPEN"
        }
      ]
    }
  ],
  "unscheduled": [
    {
      "issue": 32,
      "title": "Trial: Kotest's assertion library on top of JUnit 5 and kotlin.test (jvm, js, wasmJs)",
      "labels": [],
      "created": "2026-11-30",
      "system": null
    },
    {
      "issue": 29,
      "title": "onException does not recover subclasses of the listed exceptions",
      "labels": [
        "type: bug"
      ],
      "created": "2026-11-23",
      "system": "misc-helpers"
    },
    {
      "issue": 28,
      "title": "screenshotBrowser captures a fixed area after a fixed delay, not the browser content area",
      "labels": [
        "type: bug"
      ],
      "created": "2026-11-23",
      "system": "desktop-edge"
    },
    {
      "issue": 27,
      "title": "Segment checks accept infinite coordinates though documented to reject non-finite segments",
      "labels": [
        "type: bug"
      ],
      "created": "2026-11-23",
      "system": "geometry-queries"
    },
    {
      "issue": 22,
      "title": "Group imports as the Commenting page sets out",
      "labels": [],
      "created": "2026-11-21",
      "system": null
    },
    {
      "issue": 19,
      "title": "Generate API docs with Dokka: javadoc jar and GitHub Pages site",
      "labels": [],
      "created": "2026-11-08",
      "system": "gradle-build"
    },
    {
      "issue": 18,
      "title": "Cache Node and Yarn downloads in CI",
      "labels": [],
      "created": "2026-10-20",
      "system": "gradle-build"
    },
    {
      "issue": 16,
      "title": "Add a Color factory that returns a Result",
      "labels": [],
      "created": "2026-10-20",
      "system": "color"
    },
    {
      "issue": 15,
      "title": "Add immutable counterparts for Point and Segment",
      "labels": [],
      "created": "2026-10-20",
      "system": "geometry-value-core"
    },
    {
      "issue": 14,
      "title": "Add a screenshotArea overload that takes an AxisAlignedBox",
      "labels": [],
      "created": "2026-10-20",
      "system": "desktop-edge"
    },
    {
      "issue": 13,
      "title": "Add toImmutable() for every AxisAlignedBox",
      "labels": [],
      "created": "2026-10-20",
      "system": "box-model"
    },
    {
      "issue": 12,
      "title": "Add a compile-fail test for TwoDoubles' subclassing opt-in",
      "labels": [],
      "created": "2026-10-20",
      "system": "test-suite"
    },
    {
      "issue": 11,
      "title": "Make EPSILON a parameter of the geometry functions that use it",
      "labels": [],
      "created": "2026-10-20",
      "system": "geometry-queries"
    },
    {
      "issue": 8,
      "title": "Read-only views for Point and Square so libraries can expose geometry without copying",
      "labels": [
        "enhancement"
      ],
      "created": "2026-10-08",
      "system": "box-model"
    }
  ]
}
);
