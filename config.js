/* Settings you can edit. Save the file and upload it again to change the app. */
const CONFIG = {
  // The score sheet. When its script has usernames and passwords, the app asks for a sign-in by itself.
  signIn: true, // everyone signs in; accounts are kept in the score sheet
  sheetUrl: "https://script.google.com/macros/s/AKfycbxv5mU7px4_bOP2N9nAJ9Mlx2a58W4TSxSNSIq-iIk9aEuDoZn2JQmMP6z_Kbw3M8KkJw/exec",

  target: 15, // points per 10 questions: the dashed line in the Progress chart (0 for no line)

  // day: "YYYY-MM-DD" shows a countdown. Leave day empty if only the month is known.
  competitions: [
    { id: "AMC8",   name: "AMC 8",   exam: "29 Jan 2027", day: "2027-01-29", minutes: 40, scoring: "amc" },
    { id: "SASMO6", name: "SASMO 6", exam: "April 2027",  day: "",           minutes: 90, scoring: "sasmo" },
    { id: "SASMO7", name: "SASMO 7", exam: "April 2027",  day: "",           minutes: 90, scoring: "sasmo" },
    { id: "Kangaroo", name: "Kangaroo 5–6", exam: "13 Apr 2027", day: "2027-04-13", minutes: 75, scoring: "kangaroo" }
  ],
  otherDates: [],

  // To add a paper: put questions/<id>.js in the folder and add one line here.
  // parts: [8, 16] means the easy part ends at question 8 and the middle part at 16 (normally 10 and 20).
  // reserve: true keeps a paper out of practice until it has been taken as a mock test.
  papers: [
    { id: "amc8-2017", comp: "AMC8", name: "2017", reserve: true },
    { id: "amc8-2016", comp: "AMC8", name: "2016", reserve: true },
    { id: "amc8-2015", comp: "AMC8", name: "2015", reserve: true },
    { id: "amc8-2014", comp: "AMC8", name: "2014" },
    { id: "amc8-2013", comp: "AMC8", name: "2013" },
    { id: "amc8-2012", comp: "AMC8", name: "2012" },
    { id: "amc8-2011", comp: "AMC8", name: "2011" },
    { id: "amc8-2010", comp: "AMC8", name: "2010" },
    { id: "amc8-2009", comp: "AMC8", name: "2009" },
    { id: "amc8-2008", comp: "AMC8", name: "2008" },
    { id: "amc8-2007", comp: "AMC8", name: "2007" },
    { id: "amc8-2006", comp: "AMC8", name: "2006" },
    { id: "amc8-2005", comp: "AMC8", name: "2005" },
    { id: "amc8-2004", comp: "AMC8", name: "2004" },
    { id: "amc8-2003", comp: "AMC8", name: "2003" },
    { id: "amc8-2002", comp: "AMC8", name: "2002" },
    { id: "amc8-2001", comp: "AMC8", name: "2001" },
    { id: "amc8-2000", comp: "AMC8", name: "2000" },
    { id: "sasmo6-2019", comp: "SASMO6", name: "Set B" },
    { id: "sasmo6-2014", comp: "SASMO6", name: "Set A" },
    { id: "sasmo7-2020", comp: "SASMO7", name: "2020" },
    { id: "sasmo7-2019", comp: "SASMO7", name: "2019" },
    { id: "sasmo7-2015", comp: "SASMO7", name: "2015" },
    { id: "sasmo7-2014", comp: "SASMO7", name: "2014" },
    { id: "kangaroo56-2022", comp: "Kangaroo", name: "2022", parts: [8, 16], reserve: true },
    { id: "kangaroo56-2021", comp: "Kangaroo", name: "2021", reserve: true },
    { id: "kangaroo56-2020", comp: "Kangaroo", name: "2020" },
    { id: "kangaroo56-2019", comp: "Kangaroo", name: "2019" },
    { id: "kangaroo56-2018", comp: "Kangaroo", name: "2018" },
    { id: "kangaroo56-2017", comp: "Kangaroo", name: "2017" },
    { id: "kangaroo56-2016", comp: "Kangaroo", name: "2016" },
    { id: "kangaroo56-2015", comp: "Kangaroo", name: "2015" },
    { id: "kangaroo56-2014", comp: "Kangaroo", name: "2014" },
    { id: "kangaroo56-2013", comp: "Kangaroo", name: "2013" }
  ]
};
