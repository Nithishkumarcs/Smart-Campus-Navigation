/*
  Smart Campus Navigation
  search.js

  SMART + STRICT SEARCH

  Supports:
  - Room number search
  - Department / room name search
  - Block search
  - Floor search
  - Side search
  - Quick category search

  STRICT YEAR SEARCH EXAMPLES:

  cyber 3
  3 cyber
  cyber 3rd
  3rd cyber
  cyber third
  third cyber
  cyber third year
  third year cyber
  cyber III
  III cyber

  All should return ONLY Third Year Cyber.
*/


/* ─────────────────────────────────────────────
   BASIC NORMALIZE TEXT
───────────────────────────────────────────── */

function normalizeText(value) {

  return String(value || "")
    .trim()
    .toLowerCase();

}


/* ─────────────────────────────────────────────
   CLEAN SEARCH TEXT
───────────────────────────────────────────── */

function cleanSearchText(value) {

  return normalizeText(value)

    /* Convert separators/symbols to spaces */
    .replace(/[-_/.,()[\]{}]+/g, " ")

    /* Remove repeated spaces */
    .replace(/\s+/g, " ")

    .trim();

}


/* ─────────────────────────────────────────────
   DETECT YEAR FROM TEXT

   Returns:

   1 = First Year
   2 = Second Year
   3 = Third Year
   4 = Fourth Year

   null = No year found
───────────────────────────────────────────── */

function detectYear(value) {

  const text =
    cleanSearchText(value);


  if (!text) {
    return null;
  }


  /* ─── FOURTH YEAR ─── */

  if (

    /\bfourth\s+year\b/.test(text) ||

    /\b4th\s+year\b/.test(text) ||

    /\b4\s+year\b/.test(text) ||

    /\byear\s+fourth\b/.test(text) ||

    /\byear\s+4th\b/.test(text) ||

    /\byear\s+4\b/.test(text) ||

    /\bfourth\b/.test(text) ||

    /\b4th\b/.test(text) ||

    /\b4\b/.test(text) ||

    /\biv\b/.test(text)

  ) {

    return 4;

  }


  /* ─── THIRD YEAR ─── */

  if (

    /\bthird\s+year\b/.test(text) ||

    /\b3rd\s+year\b/.test(text) ||

    /\b3\s+year\b/.test(text) ||

    /\byear\s+third\b/.test(text) ||

    /\byear\s+3rd\b/.test(text) ||

    /\byear\s+3\b/.test(text) ||

    /\bthird\b/.test(text) ||

    /\b3rd\b/.test(text) ||

    /\b3\b/.test(text) ||

    /\biii\b/.test(text)

  ) {

    return 3;

  }


  /* ─── SECOND YEAR ─── */

  if (

    /\bsecond\s+year\b/.test(text) ||

    /\b2nd\s+year\b/.test(text) ||

    /\b2\s+year\b/.test(text) ||

    /\byear\s+second\b/.test(text) ||

    /\byear\s+2nd\b/.test(text) ||

    /\byear\s+2\b/.test(text) ||

    /\bsecond\b/.test(text) ||

    /\b2nd\b/.test(text) ||

    /\b2\b/.test(text) ||

    /\bii\b/.test(text)

  ) {

    return 2;

  }


  /* ─── FIRST YEAR ─── */

  if (

    /\bfirst\s+year\b/.test(text) ||

    /\b1st\s+year\b/.test(text) ||

    /\b1\s+year\b/.test(text) ||

    /\byear\s+first\b/.test(text) ||

    /\byear\s+1st\b/.test(text) ||

    /\byear\s+1\b/.test(text) ||

    /\bfirst\b/.test(text) ||

    /\b1st\b/.test(text) ||

    /\b1\b/.test(text) ||

    /\bi\b/.test(text)

  ) {

    return 1;

  }


  return null;

}


/* ─────────────────────────────────────────────
   NORMALIZE YEAR TO ROMAN NUMBER

   1 → i
   2 → ii
   3 → iii
   4 → iv
───────────────────────────────────────────── */

function yearToRoman(year) {

  if (year === 1) {
    return "i";
  }

  if (year === 2) {
    return "ii";
  }

  if (year === 3) {
    return "iii";
  }

  if (year === 4) {
    return "iv";
  }

  return "";

}


/* ─────────────────────────────────────────────
   REMOVE YEAR WORDS FROM QUERY

   Example:

   cyber 3
        ↓
   cyber

   3rd year cyber
        ↓
   cyber

   cyber third year
        ↓
   cyber
───────────────────────────────────────────── */

function removeYearFromSearch(value) {

  let text =
    cleanSearchText(value);


  /* ─── Fourth Year ─── */

  text = text

    .replace(/\bfourth\s+year\b/g, " ")

    .replace(/\b4th\s+year\b/g, " ")

    .replace(/\b4\s+year\b/g, " ")

    .replace(/\byear\s+fourth\b/g, " ")

    .replace(/\byear\s+4th\b/g, " ")

    .replace(/\byear\s+4\b/g, " ")

    .replace(/\bfourth\b/g, " ")

    .replace(/\b4th\b/g, " ")

    .replace(/\b4\b/g, " ")

    .replace(/\biv\b/g, " ");


  /* ─── Third Year ─── */

  text = text

    .replace(/\bthird\s+year\b/g, " ")

    .replace(/\b3rd\s+year\b/g, " ")

    .replace(/\b3\s+year\b/g, " ")

    .replace(/\byear\s+third\b/g, " ")

    .replace(/\byear\s+3rd\b/g, " ")

    .replace(/\byear\s+3\b/g, " ")

    .replace(/\bthird\b/g, " ")

    .replace(/\b3rd\b/g, " ")

    .replace(/\b3\b/g, " ")

    .replace(/\biii\b/g, " ");


  /* ─── Second Year ─── */

  text = text

    .replace(/\bsecond\s+year\b/g, " ")

    .replace(/\b2nd\s+year\b/g, " ")

    .replace(/\b2\s+year\b/g, " ")

    .replace(/\byear\s+second\b/g, " ")

    .replace(/\byear\s+2nd\b/g, " ")

    .replace(/\byear\s+2\b/g, " ")

    .replace(/\bsecond\b/g, " ")

    .replace(/\b2nd\b/g, " ")

    .replace(/\b2\b/g, " ")

    .replace(/\bii\b/g, " ");


  /* ─── First Year ─── */

  text = text

    .replace(/\bfirst\s+year\b/g, " ")

    .replace(/\b1st\s+year\b/g, " ")

    .replace(/\b1\s+year\b/g, " ")

    .replace(/\byear\s+first\b/g, " ")

    .replace(/\byear\s+1st\b/g, " ")

    .replace(/\byear\s+1\b/g, " ")

    .replace(/\bfirst\b/g, " ")

    .replace(/\b1st\b/g, " ")

    .replace(/\b1\b/g, " ")

    .replace(/\bi\b/g, " ");


  /* Remove remaining year word */

  text = text

    .replace(/\byears\b/g, " ")

    .replace(/\byear\b/g, " ")

    .replace(/\s+/g, " ")

    .trim();


  return text;

}


/* ─────────────────────────────────────────────
   DETECT DATABASE ITEM YEAR
───────────────────────────────────────────── */

function detectItemYear(item) {

  const roomName =
    cleanSearchText(
      item["Department/room name"]
    );


  /*
    IMPORTANT:

    First check explicit year text.

    Example database:

    III-Cyber security_3rd year Cyber security

    should become Year 3.
  */


  /* ─── Fourth Year ─── */

  if (

    /\bfourth\s+year\b/.test(roomName) ||

    /\b4th\s+year\b/.test(roomName) ||

    /\b4\s+year\b/.test(roomName) ||

    /\biv\b/.test(roomName)

  ) {

    return 4;

  }


  /* ─── Third Year ─── */

  if (

    /\bthird\s+year\b/.test(roomName) ||

    /\b3rd\s+year\b/.test(roomName) ||

    /\b3\s+year\b/.test(roomName) ||

    /\biii\b/.test(roomName)

  ) {

    return 3;

  }


  /* ─── Second Year ─── */

  if (

    /\bsecond\s+year\b/.test(roomName) ||

    /\b2nd\s+year\b/.test(roomName) ||

    /\b2\s+year\b/.test(roomName) ||

    /\bii\b/.test(roomName)

  ) {

    return 2;

  }


  /* ─── First Year ─── */

  if (

    /\bfirst\s+year\b/.test(roomName) ||

    /\b1st\s+year\b/.test(roomName) ||

    /\b1\s+year\b/.test(roomName) ||

    /\bi\b/.test(roomName)

  ) {

    return 1;

  }


  return null;

}


/* ─────────────────────────────────────────────
   NORMALIZE SMART SEARCH TEXT
───────────────────────────────────────────── */

function normalizeSearchText(value) {

  let text =
    cleanSearchText(value);


  const year =
    detectYear(text);


  if (year !== null) {

    const remainingText =
      removeYearFromSearch(text);


    const romanYear =
      yearToRoman(year);


    text =
      romanYear + " " + remainingText;

  }


  return text
    .replace(/\s+/g, " ")
    .trim();

}


/* ─────────────────────────────────────────────
   CREATE SEARCH TOKENS
───────────────────────────────────────────── */

function createSearchTokens(value) {

  const normalized =
    normalizeSearchText(value);


  if (!normalized) {
    return [];
  }


  return normalized

    .split(/\s+/)

    .filter(function(token) {

      return token.length > 0;

    });

}


/* ─────────────────────────────────────────────
   BASIC TOKEN MATCH
───────────────────────────────────────────── */

function smartTokenMatch(searchValue, databaseValue) {

  const searchText =
    normalizeSearchText(searchValue);


  const databaseText =
    normalizeSearchText(databaseValue);


  if (!searchText || !databaseText) {
    return false;
  }


  /* Direct normalized match */

  if (databaseText.includes(searchText)) {
    return true;
  }


  const searchTokens =
    createSearchTokens(searchValue);


  const databaseTokens =
    createSearchTokens(databaseValue);


  if (searchTokens.length === 0) {
    return false;
  }


  return searchTokens.every(function(searchToken) {

    return databaseTokens.some(function(databaseToken) {

      return databaseToken === searchToken;

    });

  });

}


/* ─────────────────────────────────────────────
   STRICT YEAR + DEPARTMENT MATCH
───────────────────────────────────────────── */

function strictYearSearchMatch(query, item) {

  const requestedYear =
    detectYear(query);


  /*
    If user did NOT enter a year,
    strict year filtering is not needed.
  */

  if (requestedYear === null) {
    return null;
  }


  const itemYear =
    detectItemYear(item);


  /*
    VERY IMPORTANT:

    User asked for a particular year.

    Therefore database item MUST have
    exactly the same year.

    cyber 3
        ↓

    III-Cyber = YES
    II-Cyber  = NO
    HOD-Cyber = NO
  */

  if (itemYear !== requestedYear) {
    return false;
  }


  /*
    Remove year information from user's query.

    cyber 3
        ↓
    cyber
  */

  const remainingQuery =
    removeYearFromSearch(query);


  /*
    If user searched only:

    3
    third
    3rd
    III

    then matching year itself is enough.
  */

  if (!remainingQuery) {
    return true;
  }


  /*
    Search remaining department/name
    ONLY after exact year is confirmed.
  */

  const searchableItemText = [

    item["Department/room name"],

    item["Room Number"],

    item["Block"],

    item["Floor"],

    item["Side"]

  ].join(" ");


  const normalizedRemaining =
    cleanSearchText(remainingQuery);


  const normalizedItem =
    cleanSearchText(searchableItemText);


  const searchTokens =
    normalizedRemaining
      .split(/\s+/)
      .filter(Boolean);


  const itemTokens =
    normalizedItem
      .split(/\s+/)
      .filter(Boolean);


  return searchTokens.every(function(searchToken) {

    return itemTokens.some(function(itemToken) {

      return (

        itemToken === searchToken ||

        itemToken.startsWith(searchToken) ||

        searchToken.startsWith(itemToken)

      );

    });

  });

}
/* ─────────────────────────────────────────────
   MAIN CAMPUS SEARCH
───────────────────────────────────────────── */

function searchCampus(query) {

  const q =
    normalizeText(query);


  /* Empty search */

  if (!q) {
    return [];
  }


  /*
    Check whether user has specified
    a particular year.

    Examples:

    cyber 3
    cyber third
    3rd cyber
    III cyber
  */

  const requestedYear =
    detectYear(query);


  return CAMPUS_DATA.filter(function(item) {


    /* ─────────────────────────────────────────
       STRICT YEAR SEARCH
    ───────────────────────────────────────── */

    if (requestedYear !== null) {

      /*
        IMPORTANT:

        When a year is present in the search,
        ONLY strictYearSearchMatch() decides
        whether the item should appear.

        This prevents:

        cyber 3

        from showing:

        II-Cyber
        HOD-Cyber
        Cyber Department
        Cyber Lab
      */

      return strictYearSearchMatch(
        query,
        item
      );

    }


    /* ─────────────────────────────────────────
       NORMAL SEARCH
       Used when NO year is entered.
    ───────────────────────────────────────── */


    const roomNumber =
      normalizeText(
        item["Room Number"]
      );


    const departmentName =
      normalizeText(
        item["Department/room name"]
      );


    const block =
      normalizeText(
        item["Block"]
      );


    const floor =
      normalizeText(
        item["Floor"]
      );


    const side =
      normalizeText(
        item["Side"]
      );


    /* Original search behaviour */

    if (

      roomNumber.includes(q) ||

      departmentName.includes(q) ||

      block.includes(q) ||

      floor.includes(q) ||

      side.includes(q)

    ) {

      return true;

    }


    /* ─────────────────────────────────────────
       FLEXIBLE TOKEN SEARCH
    ───────────────────────────────────────── */

    const combinedData = [

      item["Room Number"],

      item["Department/room name"],

      item["Block"],

      item["Floor"],

      item["Side"]

    ].join(" ");


    return smartTokenMatch(
      query,
      combinedData
    );

  });

}


/* ─────────────────────────────────────────────
   QUICK CATEGORY SEARCH
───────────────────────────────────────────── */

function categorySearch(category) {

  const selectedCategory =
    normalizeText(category);


  const categoryKeywords = {


    library: [

      "library"

    ],


    lab: [

      "lab",

      "laboratory"

    ],


    office: [

      "office",

      "principal",

      "prinicipal",

      "admission",

      "student affair"

    ],


    classroom: [],


    restroom: [

      "rest room",

      "restroom"

    ],


    auditorium: [

      "auditorium",

      "auditoriums"

    ],


    department: [

      "department"

    ],


    facultyroom: [

      "faculty room",

      "facultyroom"

    ]

  };


  const keywords =

    categoryKeywords[selectedCategory] ||

    [selectedCategory];


  return CAMPUS_DATA.filter(function(item) {


    const roomName =
      normalizeText(
        item["Department/room name"]
      );


    /* ─────────────────────────────────────────
       CLASSROOM CATEGORY
    ───────────────────────────────────────── */

    if (selectedCategory === "classroom") {


      /*
        Classroom அல்லாத locations-ஐ
        remove செய்கிறது.
      */

      if (

        roomName.includes("lab") ||

        roomName.includes("library") ||

        roomName.includes("auditorium") ||

        roomName.includes("office") ||

        roomName.includes("department") ||

        roomName.includes("faculty") ||

        roomName.includes("hod") ||

        roomName.includes("rest room") ||

        roomName.includes("restroom") ||

        roomName.includes("common") ||

        roomName.includes("principal") ||

        roomName.includes("student affair") ||

        roomName.includes("admission") ||

        roomName.includes("incubation")

      ) {

        return false;

      }


      /*
        Year-wise classrooms மட்டும்.

        Supports database names beginning with:

        I-
        II-
        III-
        IV-
      */

      return (

        roomName.startsWith("i-") ||

        roomName.startsWith("ii-") ||

        roomName.startsWith("iii-") ||

        roomName.startsWith("iv-")

      );

    }


    /* ─────────────────────────────────────────
       OTHER CATEGORIES

       Existing behaviour unchanged.
    ───────────────────────────────────────── */

    return keywords.some(function(keyword) {

      return roomName.includes(
        normalizeText(keyword)
      );

    });

  });

}


/* ─────────────────────────────────────────────
   SEARCH SUGGESTIONS
───────────────────────────────────────────── */

function getSearchSuggestions(query, limit = 7) {

  const results =
    searchCampus(query);


  return results.slice(
    0,
    limit
  );

}


/* ─────────────────────────────────────────────
   FIND EXACT ROOM
───────────────────────────────────────────── */

function findRoom(roomNumber) {

  const targetRoom =
    normalizeText(roomNumber);


  return CAMPUS_DATA.find(function(item) {

    return normalizeText(
      item["Room Number"]
    ) === targetRoom;

  });

}


/* ─────────────────────────────────────────────
   FIND ROOMS BY FLOOR
───────────────────────────────────────────── */

function findRoomsByFloor(floor) {

  const targetFloor =
    normalizeText(floor);


  return CAMPUS_DATA.filter(function(item) {

    return normalizeText(
      item["Floor"]
    ) === targetFloor;

  });

}


/* ─────────────────────────────────────────────
   FIND ROOMS BY BLOCK
───────────────────────────────────────────── */

function findRoomsByBlock(block) {

  const targetBlock =
    normalizeText(block);


  return CAMPUS_DATA.filter(function(item) {

    return normalizeText(
      item["Block"]
    ) === targetBlock;

  });

}


/* ─────────────────────────────────────────────
   FIND ROOMS BY SIDE
───────────────────────────────────────────── */

function findRoomsBySide(side) {

  const targetSide =
    normalizeText(side);


  return CAMPUS_DATA.filter(function(item) {

    return normalizeText(
      item["Side"]
    ) === targetSide;

  });

}