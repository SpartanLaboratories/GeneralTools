/* board.js: board.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit board.json and re-embed. */
window.dashboardLive&&window.dashboardLive("board",
{
  "schema": "work-board/1",
  "repo": "SpartanLaboratories/GeneralTools",
  "generated": "2026-12-29T20:40:18Z",
  "asOf": "2026-12-29",
  "tree": {
    "ref": "master",
    "sha": "45bca42"
  },
  "links": {},
  "systems": [
    {
      "slug": "gradle-build",
      "name": "gradle-build",
      "slot": 0,
      "top": "gradle-build"
    },
    {
      "slug": "misc-helpers",
      "name": "misc-helpers",
      "slot": 0,
      "top": "misc-helpers"
    },
    {
      "slug": "version-catalog",
      "name": "version-catalog",
      "slot": 0,
      "top": "version-catalog"
    },
    {
      "slug": "build-logic",
      "name": "build-logic",
      "slot": 0,
      "top": "build-logic"
    },
    {
      "slug": "module-layout-and-published-shape",
      "name": "module-layout-and-published-shape",
      "slot": 0,
      "top": "module-layout-and-published-shape"
    },
    {
      "slug": "test-suite",
      "name": "test-suite",
      "slot": 0,
      "top": "test-suite"
    },
    {
      "slug": "publication-proof-and-release-set",
      "name": "publication-proof-and-release-set",
      "slot": 0,
      "top": "publication-proof-and-release-set"
    },
    {
      "slug": "java-floor",
      "name": "java-floor",
      "slot": 0,
      "top": "java-floor"
    },
    {
      "slug": "desktop-edge",
      "name": "desktop-edge",
      "slot": 0,
      "top": "desktop-edge"
    },
    {
      "slug": "geometry-queries",
      "name": "geometry-queries",
      "slot": 0,
      "top": "geometry-queries"
    },
    {
      "slug": "color",
      "name": "color",
      "slot": 0,
      "top": "color"
    },
    {
      "slug": "geometry-value-core",
      "name": "geometry-value-core",
      "slot": 0,
      "top": "geometry-value-core"
    },
    {
      "slug": "box-model",
      "name": "box-model",
      "slot": 0,
      "top": "box-model"
    }
  ],
  "groups": [
    {
      "key": "7",
      "issue": 7,
      "title": "Make GeneralTools Kotlin Multiplatform (Color and geometry usable from common code)",
      "board": null
    },
    {
      "key": "41",
      "issue": 41,
      "title": "Move the build of 3.0.0 onto the build framework",
      "board": null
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
          "issue": 22,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 165,
          "repo": "SpartanLabsGaming/MyGameTools",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 4,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": "feat/issue-7-kotlin-multiplatform",
      "system": null,
      "step": null,
      "detail": "",
      "qa": [],
      "status": "in-progress",
      "tracker": {
        "branch": "feat/issue-7-kotlin-multiplatform",
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": null,
      "run": null,
      "group": "7",
      "order": 0
    },
    {
      "issue": 26,
      "title": "Depend on kotlin-logging 8.0.7",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-21",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "gradle-build",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "landed",
      "tracker": {
        "branch": null,
        "pr": {
          "number": 33,
          "state": "MERGED"
        }
      },
      "active": false,
      "landed": {
        "pr": null,
        "merge": null,
        "version": null,
        "date": null,
        "into": "feat/issue-7-kotlin-multiplatform"
      },
      "reconciliation": null,
      "systemName": "gradle-build",
      "run": null,
      "group": "7",
      "order": 1
    },
    {
      "issue": 20,
      "title": "Log through kotlin-logging in the JVM sources as well (MiscJvm.kt, UserActions.kt)",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-11",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "misc-helpers",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "landed",
      "tracker": {
        "branch": null,
        "pr": {
          "number": 37,
          "state": "MERGED"
        }
      },
      "active": false,
      "landed": {
        "pr": null,
        "merge": null,
        "version": null,
        "date": null,
        "into": "feat/issue-7-kotlin-multiplatform"
      },
      "reconciliation": null,
      "systemName": "misc-helpers",
      "run": null,
      "group": "7",
      "order": 2
    },
    {
      "issue": 24,
      "title": "Keep dependency and plugin versions in a version catalog",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-21",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "version-catalog",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "landed",
      "tracker": {
        "branch": null,
        "pr": {
          "number": 38,
          "state": "MERGED"
        }
      },
      "active": false,
      "landed": {
        "pr": null,
        "merge": null,
        "version": null,
        "date": null,
        "into": "feat/issue-7-kotlin-multiplatform"
      },
      "reconciliation": null,
      "systemName": "version-catalog",
      "run": null,
      "group": "7",
      "order": 3
    },
    {
      "issue": 25,
      "title": "Keep the shared build configuration in convention plugins",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-21",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "build-logic",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "landed",
      "tracker": {
        "branch": null,
        "pr": {
          "number": 39,
          "state": "MERGED"
        }
      },
      "active": false,
      "landed": {
        "pr": null,
        "merge": null,
        "version": null,
        "date": null,
        "into": "feat/issue-7-kotlin-multiplatform"
      },
      "reconciliation": null,
      "systemName": "build-logic",
      "run": null,
      "group": "7",
      "order": 4
    },
    {
      "issue": 21,
      "title": "Split the multiplatform build into a core module and a module per device family before 3.0.0 ships",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-11",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "module-layout-and-published-shape",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "landed",
      "tracker": {
        "branch": null,
        "pr": {
          "number": 49,
          "state": "MERGED"
        }
      },
      "active": false,
      "landed": {
        "pr": null,
        "merge": null,
        "version": null,
        "date": null,
        "into": "feat/issue-7-kotlin-multiplatform"
      },
      "reconciliation": null,
      "systemName": "module-layout-and-published-shape",
      "run": null,
      "group": "7",
      "order": 5
    },
    {
      "issue": 30,
      "title": "Review the seven built units of 3.0.0 against the test sets, their plans and the documentation standard",
      "state": "OPEN",
      "created": "2026-11-23",
      "parent": 7,
      "waitsOn": [
        {
          "issue": 41,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 21,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-26T06:34:16Z",
          "build": "clear",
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
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "test-suite",
      "run": null,
      "group": "7",
      "order": 6
    },
    {
      "issue": 31,
      "title": "Release GeneralTools 3.0.0",
      "state": "OPEN",
      "created": "2026-11-23",
      "parent": 7,
      "waitsOn": [
        {
          "issue": 41,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 30,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 21,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-26T06:34:16Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 25,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-06T20:19:57Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 24,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-05T13:46:13Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 20,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-05T12:11:31Z",
          "build": "clear",
          "locality": "local-repository"
        },
        {
          "issue": 26,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-04T05:16:39Z",
          "build": "clear",
          "locality": "local-repository"
        }
      ],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "publication-proof-and-release-set",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "publication-proof-and-release-set",
      "run": null,
      "group": "7",
      "order": 7
    },
    {
      "issue": 23,
      "title": "Set the Java floor apart from the toolchain and guard it in check",
      "state": "OPEN",
      "created": "2026-11-21",
      "parent": 41,
      "waitsOn": [
        {
          "issue": 25,
          "state": "CLOSED",
          "stateReason": "COMPLETED",
          "closedAt": "2026-12-06T20:19:57Z",
          "build": "pre-built",
          "locality": "local-repository"
        }
      ],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "java-floor",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "java-floor",
      "run": null,
      "group": "41",
      "order": 1
    }
  ],
  "roadmap": [
    {
      "issue": 7,
      "title": "Make GeneralTools Kotlin Multiplatform (Color and geometry usable from common code)",
      "state": "OPEN",
      "board": null,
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
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        },
        {
          "issue": 21,
          "title": "Split the multiplatform build into a core module and a module per device family before 3.0.0 ships",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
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
        },
        {
          "issue": 41,
          "title": "Move the build of 3.0.0 onto the build framework",
          "state": "OPEN"
        }
      ]
    },
    {
      "issue": 41,
      "title": "Move the build of 3.0.0 onto the build framework",
      "state": "OPEN",
      "board": null,
      "items": [
        {
          "issue": 23,
          "title": "Set the Java floor apart from the toolchain and guard it in check",
          "state": "OPEN"
        },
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
      "issue": 51,
      "title": "The Kotlin Multiplatform research README names a folder on a personal computer",
      "labels": [],
      "created": "2026-12-29",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 50,
      "title": "Five links in the Kotlin Multiplatform research README lead to files that are not on the default branch",
      "labels": [],
      "created": "2026-12-29",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 42,
      "title": "The state board records the adoption state of the build",
      "labels": [],
      "created": "2026-12-25",
      "system": "gradle-build"
    },
    {
      "issue": 40,
      "title": "The published POM's SCM connection uses git://, which GitHub no longer serves",
      "labels": [
        "type: bug"
      ],
      "created": "2026-12-23",
      "system": "gradle-build"
    },
    {
      "issue": 36,
      "title": "Declare the checked exceptions of the JVM helpers with @Throws",
      "labels": [],
      "created": "2026-12-04",
      "system": "desktop-edge"
    },
    {
      "issue": 35,
      "title": "UserActionsTest leaves three temporary files behind on every run",
      "labels": [],
      "created": "2026-12-04",
      "system": "test-suite"
    },
    {
      "issue": 34,
      "title": "Remove or expose the unused input helpers of UserActions",
      "labels": [],
      "created": "2026-12-04",
      "system": "desktop-edge"
    },
    {
      "issue": 32,
      "title": "Trial: Kotest's assertion library on top of JUnit 5 and kotlin.test (jvm, js, wasmJs)",
      "labels": [],
      "created": "2026-11-30",
      "system": "test-suite"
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
      "system": null,
      "unassigned": true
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
  ],
  "issues": [
    {
      "issue": 1,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-09-06",
      "closedAt": "2026-09-09",
      "title": "Color Methods used downstream"
    },
    {
      "issue": 3,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-09-08",
      "closedAt": "2026-09-09",
      "title": "geometry: add Segment / Ray / Aabb + intersection tests + Point vector ops"
    },
    {
      "issue": 7,
      "state": "OPEN",
      "created": "2026-10-07"
    },
    {
      "issue": 8,
      "state": "OPEN",
      "created": "2026-10-08"
    },
    {
      "issue": 11,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 12,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 13,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 14,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 15,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 16,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 17,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 18,
      "state": "OPEN",
      "created": "2026-10-20"
    },
    {
      "issue": 19,
      "state": "OPEN",
      "created": "2026-11-08"
    },
    {
      "issue": 20,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-11",
      "closedAt": "2026-12-05"
    },
    {
      "issue": 21,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-11",
      "closedAt": "2026-12-26"
    },
    {
      "issue": 22,
      "state": "OPEN",
      "created": "2026-11-21"
    },
    {
      "issue": 23,
      "state": "OPEN",
      "created": "2026-11-21"
    },
    {
      "issue": 24,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-21",
      "closedAt": "2026-12-05"
    },
    {
      "issue": 25,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-21",
      "closedAt": "2026-12-06"
    },
    {
      "issue": 26,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-21",
      "closedAt": "2026-12-04"
    },
    {
      "issue": 27,
      "state": "OPEN",
      "created": "2026-11-23"
    },
    {
      "issue": 28,
      "state": "OPEN",
      "created": "2026-11-23"
    },
    {
      "issue": 29,
      "state": "OPEN",
      "created": "2026-11-23"
    },
    {
      "issue": 30,
      "state": "OPEN",
      "created": "2026-11-23"
    },
    {
      "issue": 31,
      "state": "OPEN",
      "created": "2026-11-23"
    },
    {
      "issue": 32,
      "state": "OPEN",
      "created": "2026-11-30"
    },
    {
      "issue": 34,
      "state": "OPEN",
      "created": "2026-12-04"
    },
    {
      "issue": 35,
      "state": "OPEN",
      "created": "2026-12-04"
    },
    {
      "issue": 36,
      "state": "OPEN",
      "created": "2026-12-04"
    },
    {
      "issue": 40,
      "state": "OPEN",
      "created": "2026-12-23"
    },
    {
      "issue": 41,
      "state": "OPEN",
      "created": "2026-12-25"
    },
    {
      "issue": 42,
      "state": "OPEN",
      "created": "2026-12-25"
    },
    {
      "issue": 50,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 51,
      "state": "OPEN",
      "created": "2026-12-29"
    }
  ]
}
);
