/* Data copied from Campus.xlsx.
   Blank Excel rows are skipped.
   Database values are not rewritten.
*/

const CAMPUS_DATA = [
  {
    "Room Number": "B001",
    "Department/room name": "PT Room",
    "Block": "B-block",
    "Floor": "Ground",
    "Side": "right ",
    "Direction": "reach ground floor ->turn right(near steps)"
  },
  {
    "Room Number": "B002",
    "Department/room name": "survelling lab/environment lab",
    "Block": "B-block",
    "Floor": "Ground",
    "Side": "right ",
    "Direction": "reach ground floor ->turn right(5th room)"
  },
  {
    "Room Number": "B003",
    "Department/room name": "civil lab 1",
    "Block": "B-block",
    "Floor": "Ground",
    "Side": "right ",
    "Direction": "reach ground floor ->turn right(4th room)"
  },
  {
    "Room Number": "B004",
    "Department/room name": "strength of material lab/soil lab",
    "Block": "B-block",
    "Floor": "Ground",
    "Side": "right ",
    "Direction": "reach ground floor ->turn right(3rd room)"
  },
  {
    "Room Number": "B005",
    "Department/room name": "civil lab 2",
    "Block": "B-block",
    "Floor": "Ground",
    "Side": "right ",
    "Direction": "reach ground floor ->turn right(2nd room)"
  },
  {
    "Room Number": "B006",
    "Department/room name": "fluid mechanics lab",
    "Block": "B-block",
    "Floor": "Ground",
    "Side": "right ",
    "Direction": "reach ground floor ->turn right(1st room)"
  },
  {
    "Room Number": "B008-B011",
    "Department/room name": "library",
    "Block": "B-block",
    "Floor": "Ground",
    "Side": "left",
    "Direction": "reach ground floor ->turn left"
  },
  {
    "Room Number": "B012",
    "Department/room name": "CSE hardware lab/CSE incubation centre",
    "Block": "B-block",
    "Floor": "Ground",
    "Side": "left",
    "Direction": "reach ground floor ->turn left"
  },
  {
    "Room Number": "B013",
    "Department/room name": "concrete highway lab",
    "Block": "B-block",
    "Floor": "Ground",
    "Side": "left",
    "Direction": "reach ground floor ->turn left"
  },
  {
    "Room Number": "B014",
    "Department/room name": "Girls rest room",
    "Block": "B-block",
    "Floor": "Ground",
    "Side": "left",
    "Direction": "reach ground floor ->turn left ->go last"
  },
  {
    "Room Number": "B015-B018",
    "Department/room name": "Auditorium",
    "Block": "B-block",
    "Floor": "Ground",
    "Side": "left",
    "Direction": "reach ground floor ->turn left->reach end and turn right"
  },

  {
    "Room Number": "B101",
    "Department/room name": "staff restroom",
    "Block": "B-block",
    "Floor": "First",
    "Side": "left",
    "Direction": "reach ground floor ->use steps ->reach 1st floor ->turn left->go straight(7th room)"
  },
  {
    "Room Number": "B102",
    "Department/room name": "Prinicipal Room,",
    "Block": "B-block",
    "Floor": "First",
    "Side": "left",
    "Direction": "reach ground floor ->use steps ->reach 1st floor ->turn left ->go straight(6th room)"
  },
  {
    "Room Number": "B103",
    "Department/room name": "office room,",
    "Block": "B-block",
    "Floor": "First",
    "Side": "left",
    "Direction": "reach ground floor ->use steps ->reach 1st floor ->turn left ->go straight(5th room)"
  },
  {
    "Room Number": "B104",
    "Department/room name": "student affair,",
    "Block": "B-block",
    "Floor": "First",
    "Side": "left",
    "Direction": "reach ground floor ->use steps ->reach 1st floor ->turn left ->go straight(4th room)"
  },
  {
    "Room Number": "B105",
    "Department/room name": "smart class,",
    "Block": "B-block",
    "Floor": "First",
    "Side": "left",
    "Direction": "reach ground floor ->use steps ->reach 1st floor ->turn left ->go straight(3rd room)"
  },
  {
    "Room Number": "B106",
    "Department/room name": "unnamed room,",
    "Block": "B-block",
    "Floor": "First",
    "Side": "left",
    "Direction": "reach ground floor ->use steps ->reach 1st floor ->turn left ->go straight(2nd room)"
  },
  {
    "Room Number": "B107",
    "Department/room name": "VP/Admission cell,",
    "Block": "B-block",
    "Floor": "First",
    "Side": "left",
    "Direction": "reach ground floor ->use steps ->reach 1st floor ->turn left ->go straight(1st room)"
  },
  {
    "Room Number": "B109",
    "Department/room name": "unnamed room,",
    "Block": "B-block",
    "Floor": "First",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 1st floor ->turn right ->go straight(1st room)"
  },
  {
    "Room Number": "B110",
    "Department/room name": "unnamed room,",
    "Block": "B-block",
    "Floor": "First",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 1st floor ->turn right ->go straight(2nd room)"
  },
  {
    "Room Number": "B111",
    "Department/room name": "unnamed room,",
    "Block": "B-block",
    "Floor": "First",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 1st floor ->turn right ->go straight(3rd room)"
  },
  {
    "Room Number": "B112",
    "Department/room name": "unnamed room,",
    "Block": "B-block",
    "Floor": "First",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 1st floor ->turn right ->go straight(4th room)"
  },
  {
    "Room Number": "B113",
    "Department/room name": "unnamed room,",
    "Block": "B-block",
    "Floor": "First",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 1st floor ->turn right ->go straight(5th room)"
  },
  {
    "Room Number": "B114",
    "Department/room name": "Boys rest room",
    "Block": "B-block",
    "Floor": "First",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 1st floor ->turn right ->go last"
  },
  {
    "Room Number": "B115",
    "Department/room name": "Elective hall",
    "Block": "B-block",
    "Floor": "First",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 1st floor ->turn right ->go last->turn left(1st room)"
  },
  {
    "Room Number": "B116",
    "Department/room name": "II-MBA,2nd year MBA",
    "Block": "B-block",
    "Floor": "First",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 1st floor ->turn right ->go last->turn left(2nd room)"
  },
  {
    "Room Number": "B117",
    "Department/room name": "I-MBA,1st year MBA",
    "Block": "B-block",
    "Floor": "First",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 1st floor ->turn right ->go last->turn left(3rd room)"
  },
  {
    "Room Number": "B118",
    "Department/room name": "MBA Faculty Room",
    "Block": "B-block",
    "Floor": "First",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 1st floor ->turn right ->go last->turn left(4th room)"
  },
  {
    "Room Number": "B119",
    "Department/room name": "MBA Department ",
    "Block": "B-block",
    "Floor": "First",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 1st floor ->turn right ->go last->turn left(5th room)"
  },

  {
    "Room Number": "B201",
    "Department/room name": "Staff rest room",
    "Block": "B-block",
    "Floor": "Second",
    "Side": "left",
    "Direction": "reach ground floor ->use steps ->reach 2nd floor ->turn left ->go straight(7th room)"
  },
  {
    "Room Number": "B202",
    "Department/room name": "IV-CSE-A,4th year CSE A",
    "Block": "B-block",
    "Floor": "Second",
    "Side": "left",
    "Direction": "reach ground floor ->use steps ->reach 2nd floor ->turn left ->go straight(6th room)"
  },
  {
    "Room Number": "B203",
    "Department/room name": "IV-CSE-B,4th year CSE B",
    "Block": "B-block",
    "Floor": "Second",
    "Side": "left",
    "Direction": "reach ground floor ->use steps ->reach 2nd floor ->turn left ->go straight(5th room)"
  },
  {
    "Room Number": "B204",
    "Department/room name": "III-CSE-A,3rd year CSE A",
    "Block": "B-block",
    "Floor": "Second",
    "Side": "left",
    "Direction": "reach ground floor ->use steps ->reach 2nd floor ->turn left ->go straight(4th room)"
  },
  {
    "Room Number": "B205",
    "Department/room name": "III-CSE-B,3rd year CSE B",
    "Block": "B-block",
    "Floor": "Second",
    "Side": "left",
    "Direction": "reach ground floor ->use steps ->reach 2nd floor ->turn left ->go straight(3rd room)"
  },
  {
    "Room Number": "B206",
    "Department/room name": "CSE faculty room",
    "Block": "B-block",
    "Floor": "Second",
    "Side": "left",
    "Direction": "reach ground floor ->use steps ->reach 2nd floor ->turn left ->go straight(2nd room)"
  },
  {
    "Room Number": "B207",
    "Department/room name": "HOD-CSE-Department,CSE HOD",
    "Block": "B-block",
    "Floor": "Second",
    "Side": "left",
    "Direction": "reach ground floor ->use steps ->reach 2nd floor ->turn left ->go straight(1st room)"
  },
  {
    "Room Number": "B209",
    "Department/room name": "CC2 lab(computer centre-2)",
    "Block": "B-block",
    "Floor": "Second",
    "Side": "",
    "Direction": "reach ground floor ->use steps ->reach 2nd floor ->opposite to steps"
  },
  {
    "Room Number": "B210",
    "Department/room name": "Science and Humanity department",
    "Block": "B-block",
    "Floor": "Second",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 2nd floor ->turn right ->go straight(1st room)"
  },
  {
    "Room Number": "B211",
    "Department/room name": "Science and Humanity faculty room",
    "Block": "B-block",
    "Floor": "Second",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 2nd floor ->turn right ->go straight(2nd room)"
  },
  {
    "Room Number": "B212",
    "Department/room name": "II-CSE-A,2nd year CSE A",
    "Block": "B-block",
    "Floor": "Second",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 2nd floor ->turn right ->go straight(3rd room)"
  },
  {
    "Room Number": "B213",
    "Department/room name": "II-CSE-B,2nd year CSE B",
    "Block": "B-block",
    "Floor": "Second",
    "Side": "right",
    "Direction": "reach ground floor ->use stesp->reach 2nd floor ->turn right ->go straight(4th room)"
  },
  {
    "Room Number": "B214",
    "Department/room name": "III-Cyber security,3rd year Cyber security",
    "Block": "B-block",
    "Floor": "Second",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 2nd floor ->turn right ->go straight(5th room)"
  },

  {
    "Room Number": "B215",
    "Department/room name": "IV-IT,4th year IT",
    "Block": "B-block",
    "Floor": "Second",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 2nd floor ->turn right ->go straight(6th room)"
  },
  {
    "Room Number": "B221",
    "Department/room name": "girls rest room",
    "Block": "B-block",
    "Floor": "Second",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 2nd floor ->turn right ->go last"
  },
  {
    "Room Number": "B216",
    "Department/room name": "unnamed room",
    "Block": "B-block",
    "Floor": "Second",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 2nd floor ->turn right ->go straight->turn left(1st room)"
  },
  {
    "Room Number": "B217",
    "Department/room name": "unnamed room",
    "Block": "B-block",
    "Floor": "Second",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 2nd floor ->turn right ->go straight->turn left(2nd room)"
  },
  {
    "Room Number": "B218",
    "Department/room name": "II-AIML,2nd year AIML",
    "Block": "B-block",
    "Floor": "Second",
    "Side": "right",
    "Direction": "reach ground floor ->use steps->reach 2nd floor ->turn right ->go straight->turn left(3rd room)"
  },
  {
    "Room Number": "B219",
    "Department/room name": "unnamed room",
    "Block": "B-block",
    "Floor": "Second",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 2nd floor ->turn right ->go straight->turn left(4th room)"
  },
  {
    "Room Number": "B220",
    "Department/room name": "Maths Department",
    "Block": "B-block",
    "Floor": "Second",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 2nd floor ->turn right ->go straight->turn left(5th room)"
  },

  {
    "Room Number": "B301",
    "Department/room name": "staff rest room",
    "Block": "B-block",
    "Floor": "Third",
    "Side": "left",
    "Direction": "reach ground floor ->use steps ->reach 3rd floor ->turn left->go straight(7th room)"
  },
  {
    "Room Number": "B302",
    "Department/room name": "IV-AIDS,4th year AIDS",
    "Block": "B-block",
    "Floor": "Third",
    "Side": "left",
    "Direction": "reach ground floor ->use steps ->reach 3rd floor ->turn left->go straight(6th room)"
  },
  {
    "Room Number": "B303",
    "Department/room name": "III-AIDS,3rd year AIDS",
    "Block": "B-block",
    "Floor": "Third",
    "Side": "left",
    "Direction": "reach ground floor ->use steps ->reach 3rd floor ->turn left->go straight(5th room)"
  },
  {
    "Room Number": "B304",
    "Department/room name": "II-AIDS,2nd year AIDS",
    "Block": "B-block",
    "Floor": "Third",
    "Side": "left",
    "Direction": "reach ground floor ->use steps ->reach 3rd floor ->turn left->go straight(4th room)"
  },
  {
    "Room Number": "B305",
    "Department/room name": "III-AIML,3rd year AIML",
    "Block": "B-block",
    "Floor": "Third",
    "Side": "left",
    "Direction": "reach ground floor ->use steps ->reach 3rd floor ->turn left->go straight(3rd room)"
  },
  {
    "Room Number": "B306",
    "Department/room name": "AIDS faculty room",
    "Block": "B-block",
    "Floor": "Third",
    "Side": "left",
    "Direction": "reach ground floor ->use steps  ->reach 3rd floor ->turn left->go straight(2nd room)"
  },
  {
    "Room Number": "B307",
    "Department/room name": "HOD-AIDS-Department",
    "Block": "B-block",
    "Floor": "Third",
    "Side": "left",
    "Direction": "reach ground floor ->use steps ->reach 3rd floor ->turn left->go straight(1st room)"
  },
  {
    "Room Number": "B308",
    "Department/room name": "CC3 lab(computer centre-3)",
    "Block": "B-block",
    "Floor": "Third",
    "Side": "infront of steps",
    "Direction": "reach ground floor ->use steps  ->reach 3rd floor ->opposite to steps"
  },
  {
    "Room Number": "B309",
    "Department/room name": "HOD-IT/Cyber security-Department",
    "Block": "B-block",
    "Floor": "Third",
    "Side": "right",
    "Direction": "reach ground floor ->use steps  ->reach 3rd floor ->turn right ->go straight(1st room)"
  },
  {
    "Room Number": "B310",
    "Department/room name": "IT/CS faculty room",
    "Block": "B-block",
    "Floor": "Third",
    "Side": "right",
    "Direction": "reach ground floor ->use steps  ->reach 3rd floor ->turn right ->go straight(2nd room)"
  },
  {
    "Room Number": "B311",
    "Department/room name": "II-Cyber Security ,2nd year Cyber Security",
    "Block": "B-block",
    "Floor": "Third",
    "Side": "right",
    "Direction": "reach ground floor ->use  steps ->reach 3rd floor ->turn right ->go straight(3rd room)"
  },
  {
    "Room Number": "B312",
    "Department/room name": "II-IT,2nd year IT",
    "Block": "B-block",
    "Floor": "Third",
    "Side": "right",
    "Direction": "reach ground floor ->use  steps ->reach 3rd floor ->turn right ->go straight(4th room)"
  },
  {
    "Room Number": "B313",
    "Department/room name": "III-IT,3rd year IT",
    "Block": "B-block",
    "Floor": "Third",
    "Side": "right",
    "Direction": "reach ground floor ->use  steps ->reach 3rd floor ->turn right ->go straight(5th room)"
  },
  {
    "Room Number": "B314",
    "Department/room name": "unnamed room",
    "Block": "B-block",
    "Floor": "Third",
    "Side": "right",
    "Direction": "reach ground floor ->use  steps ->reach 3rd floor ->turn right ->go straight(6th room)"
  },
  {
    "Room Number": "B329",
    "Department/room name": "boys rest room",
    "Block": "B-block",
    "Floor": "Third",
    "Side": "right",
    "Direction": "reach ground floor ->use  steps ->reach 3rd floor ->turn right ->go last"
  },
  {
    "Room Number": "B315-B317",
    "Department/room name": "unnamed room",
    "Block": "B-block",
    "Floor": "Third",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 3rd floor ->turn right ->go last->turn left(1st room)"
  },
  {
    "Room Number": "B318-B320",
    "Department/room name": "IV-civil,4th year civil",
    "Block": "B-block",
    "Floor": "Third",
    "Side": "right",
    "Direction": "reach ground floor ->use  steps->reach 3rd floor ->turn right ->go last->turn left(2nd room)"
  },
  {
    "Room Number": "B321-B323",
    "Department/room name": "III-civil,3rd year civil",
    "Block": "B-block",
    "Floor": "Third",
    "Side": "right",
    "Direction": "reach ground floor ->use  steps ->reach 3rd floor ->turn right ->go last->turn left(3rd room)"
  },
  {
    "Room Number": "B324-B326",
    "Department/room name": "II-civil,2nd year civil",
    "Block": "B-block",
    "Floor": "Third",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 3rd floor ->turn right ->go last->turn left(4th room)"
  },
  {
    "Room Number": "B327",
    "Department/room name": "civil faculty room",
    "Block": "B-block",
    "Floor": "Third",
    "Side": "right",
    "Direction": "reach ground floor ->use steps ->reach 3rd floor ->turn right ->go last->turn left(5th room)"
  },
  {
    "Room Number": "B328",
    "Department/room name": "Civil department ,3rd year Civil",
    "Block": "B-block",
    "Floor": "Third",
    "Side": "right",
    "Direction": "reach ground floor ->use  steps ->reach 3rd floor ->turn right ->go last->turn left(5th room)"
  }
];