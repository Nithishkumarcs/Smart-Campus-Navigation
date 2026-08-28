/*
  Smart Campus Navigation
  navigation.js

  This file handles:
  - Floor identification
  - Direction splitting
  - Navigation step creation

  IMPORTANT:
  The Direction value in data.js is NOT changed.
*/


/* ─────────────────────────────────────────────
   GET FLOOR COLOR CLASS
───────────────────────────────────────────── */

function floorClass(floor) {

  const floorName = normalizeText(floor);

  if (floorName.includes("ground")) {
    return "ground";
  }

  if (floorName.includes("first")) {
    return "first";
  }

  if (floorName.includes("second")) {
    return "second";
  }

  if (floorName.includes("third")) {
    return "third";
  }

  return "first";
}


/* ─────────────────────────────────────────────
   CLEAN STEP FOR DISPLAY
───────────────────────────────────────────── */

function formatNavigationStep(step) {

  /*
    This only cleans extra spaces for displaying
    the direction.

    It does NOT change the Direction stored
    inside data.js.
  */

  return String(step || "")
    .trim()
    .replace(/\s+/g, " ");
}


/* ─────────────────────────────────────────────
   SPLIT DATABASE DIRECTION
───────────────────────────────────────────── */

function getDirectionParts(direction) {

  const rawDirection =
    String(direction || "");

  if (!rawDirection.trim()) {
    return [];
  }


  /*
    Example:

    reach ground floor
    ->use steps
    ->reach 2nd floor
    ->turn right
    ->go straight(3rd room)

    becomes separate navigation steps.
  */

  return rawDirection
    .split("->")
    .map(function(step) {

      return formatNavigationStep(step);

    })
    .filter(function(step) {

      return step !== "";

    });

}


/* ─────────────────────────────────────────────
   BUILD COMPLETE NAVIGATION
───────────────────────────────────────────── */

function buildNavigationSteps(item) {

  const navigationSteps = [];


  /* ───── START ───── */

  navigationSteps.push({

    text: "Start from Campus Entrance",

    sub: "Begin your navigation",

    type: "start"

  });


  /* ───── DATABASE DIRECTIONS ───── */

  const directionParts =
    getDirectionParts(item["Direction"]);


  directionParts.forEach(function(direction) {

    navigationSteps.push({

      text: direction,

      sub: "",

      type: "mid"

    });

  });


  /* ───── DESTINATION ───── */

  const destinationName =
    item["Department/room name"] ||
    item["Room Number"] ||
    "Destination";


  const roomNumber =
    item["Room Number"] || "";


  navigationSteps.push({

    text: destinationName,

    sub:
      roomNumber
        ? "Room " + roomNumber
        : "",

    type: "end"

  });


  return navigationSteps;
}


/* ─────────────────────────────────────────────
   GET ROOM NAVIGATION INFORMATION
───────────────────────────────────────────── */

function getNavigationInformation(item) {

  if (!item) {
    return null;
  }


  return {

    roomNumber:
      item["Room Number"] || "",

    roomName:
      item["Department/room name"] || "",

    block:
      item["Block"] || "",

    floor:
      item["Floor"] || "",

    side:
      item["Side"] || "",

    direction:
      item["Direction"] || "",

    steps:
      buildNavigationSteps(item)

  };

}