/*
  Smart Campus Navigation
  qr.js

  Handles:
  - Destination URL
  - Room link
  - Copy destination link
*/


/* ─────────────────────────────────────────────
   CREATE DESTINATION URL
───────────────────────────────────────────── */

function destinationUrl(item) {

  if (!item) {
    return "";
  }


  /*
    Get current page URL without existing hash.

    Example:

    index.html#room=B101

    becomes:

    index.html
  */

  const baseUrl =
    window.location.href.split("#")[0];


  /*
    Get room number from database.
  */

  const roomNumber =
    item["Room Number"] || "";


  /*
    Create destination URL.

    Example:

    index.html#room=B101
  */

  return (
    baseUrl +
    "#room=" +
    encodeURIComponent(roomNumber)
  );

}


/* ─────────────────────────────────────────────
   COPY DESTINATION LINK
───────────────────────────────────────────── */

async function copyDestinationLink(item) {

  if (!item) {
    return false;
  }


  const url =
    destinationUrl(item);


  /*
    First try the modern Clipboard API.
  */

  try {

    await navigator.clipboard.writeText(url);

    return true;

  }

  catch (error) {

    /*
      Some mobile browsers or local HTML
      environments may not allow
      navigator.clipboard.

      So use a fallback method.
    */

    try {

      const textArea =
        document.createElement("textarea");


      textArea.value = url;


      /*
        Keep temporary textarea outside
        visible screen.
      */

      textArea.style.position = "fixed";

      textArea.style.left = "-9999px";

      textArea.style.top = "-9999px";


      document.body.appendChild(textArea);


      textArea.focus();

      textArea.select();


      document.execCommand("copy");


      document.body.removeChild(textArea);


      return true;

    }

    catch (fallbackError) {

      console.error(
        "Unable to copy destination link:",
        fallbackError
      );


      return false;

    }

  }

}


/* ─────────────────────────────────────────────
   GET ROOM FROM URL
───────────────────────────────────────────── */

function getRoomNumberFromUrl() {

  const hash =
    window.location.hash;


  if (!hash) {
    return "";
  }


  /*
    Example:

    #room=B101
  */

  if (hash.startsWith("#room=")) {

    const roomNumber =
      hash.substring(6);


    return decodeURIComponent(
      roomNumber
    );

  }


  return "";

}


/* ─────────────────────────────────────────────
   CHECK DESTINATION LINK
───────────────────────────────────────────── */

function hasDestinationLink() {

  return (
    getRoomNumberFromUrl() !== ""
  );

}


/* ─────────────────────────────────────────────
   OPEN DESTINATION FROM URL
───────────────────────────────────────────── */

function getDestinationFromUrl() {

  const roomNumber =
    getRoomNumberFromUrl();


  if (!roomNumber) {
    return null;
  }


  /*
    findRoom() comes from search.js
  */

  return findRoom(roomNumber);

}