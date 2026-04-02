// Journal Entries (Expand as needed)
const entries = [
  {
      // ...existing entries...
    date: '2026-01-07', 
    title: 'Apostasy and Restoration',
    content: `
      <span class="scripture">2 Thessalonians 2:3</span>
      Let no man deceive you by any means: for that day shall not come, except there come a falling away first, and that man of sin be revealed, the son of perdition.<br>
      The Lord foretold a falling away before true restoration.
    `
  },
  {
    date: '2026-01-14',
    title: 'Seeking Answers in the Lord’s Way',
    content: `
      How would the Lord want me to seek answers to questions and acquire spiritual knowledge?
      <ol>
        <li>Act in faith.</li>
        <li>Examine concepts and questions with an eternal perspective.</li>
        <li>Seek further understanding through divinely appointed sources.</li>
      </ol>
    `
  },
  {
    date: '2026-01-21',
    title: 'Testimony of the Book of Mormon',
    content: `
      <span class="scripture">D&C 17:6</span>
      And he has translated the book, even that part which I have commanded him, and as your Lord and your God liveth it is true.
    `
  },
  {
    date: '2026-01-28',
    title: 'Our Duty in the True and Living Church',
    content: `
      Being a member of the “only true and living church” means loving and inviting all to Christ, not believing we are better than others.<br>
      <span class="scripture">D&C 1:30; Matthew 16:18-19</span>
    `
  },
  {
    date: '2026-02-03',
    title: 'Doctrine of Salvation for All',
    content: `
      "When God revealed to Joseph Smith and Sidney Rigdon that there was a place prepared for all... it was a new doctrine to this generation, and many stumbled at it." <i>(Brigham Young, 1997)</i><br>
      <span class="scripture">D&C 21:4-5</span>
    `
  },
  {
    date: '2026-02-11',
    title: 'Study Focus',
    content: `
      Read: 
      <span class="scripture">D&C 101; D&C 105</span>
    `
  },
  {
    date: '2026-02-18',
    title: 'Revelation of Additional Scriptures',
    content: `
      <span class="scripture">D&C 1:17, 21-23, 37</span>
    `
  },
  {
    date: '2026-02-25',
    title: 'Vision and Further Revelation',
    content: `
      <span class="scripture">D&C 76:50-54; D&C 95:8</span>
    `
  },
  {
    date: '2026-03-04',
    title: 'Trials and Relief Society',
    content: `
      Trials and Tribulations: <span class="scripture">D&C 112:10-13; 121:1-3</span><br>
      Relief Society: <span class="scripture">D&C 122:7-10; 25:5-7; 10:15</span>
    `
  },
  {
    date: '2026-03-11',
    title: 'Baptism for Ancestors',
    content: `
      <span class="scripture">D&C 138:32-33; 124:32-34,55; 109:22-25</span>
    `
  },
  {
    date: '2026-03-18',
    title: 'Eternal and Plural Marriage',
    content: `
      <b>Eternal Marriage:</b> <span class="scripture">D&C 49:15-17; 132:19</span><br>
      <b>Plural Marriage:</b> <span class="scripture">D&C 132:1,40,45; Jacob 2:27-30</span>
    `
  },
  {
    date: '2026-03-25',
    title: 'The Prophetic Mission and the Martyrdom of Joseph Smith',
    content: `
      <b>Scriptures:</b> <span class="scripture">D&C 135:1-3; 124:1</span><br>
      Read: <span class="scripture">Joseph Smith - History 1:33</span><br>
      The negative commentary … Ensign or Laguna, Nov. 2014, 30) <i>Niel L. Anderson</i>.
    `
  },
  {
    date: '2026-04-01',
    title: 'The revelation of the Priesthood',
    content: `
      <span class="scripture">2 Nephi 26:33</span><br>
      <span class="scripture">Galatians 3:28</span>
    `
  },
];
// Sort entries by date ascending
entries.sort((a, b) => a.date.localeCompare(b.date));

let current = 0;
const entryDiv = document.getElementById('entry');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');


// Helper to convert scripture references to links
function scriptureToLink(ref) {
  // Map book names to URL fragments
  const bookMap = {
    'D&C': 'dc',
    'Doctrine and Covenants': 'dc',
    'Jacob': 'bofm/jacob',
    'Matthew': 'nt/matt',
    '2 Thessalonians': 'nt/2-thes',
    '2 Nephi': 'bofm/2-ne',
    '1 Nephi': 'bofm/1-ne',
    'Mosiah': 'bofm/mosiah',
    'Alma': 'bofm/alma',
    'Helaman': 'bofm/hel',
    '3 Nephi': 'bofm/3-ne',
    '4 Nephi': 'bofm/4-ne',
    'Ether': 'bofm/ether',
    'Moroni': 'bofm/moroni',
    'Moses': 'pgp/moses',
    'Abraham': 'pgp/abr',
    'Articles of Faith': 'pgp/a-of-f',
    'Revelation': 'nt/rev',
    'John': 'nt/john',
    'Luke': 'nt/luke',
    'Mark': 'nt/mark',
    'Acts': 'nt/acts',
    'Romans': 'nt/rom',
    'Galatians': 'nt/gal',
    'Ephesians': 'nt/eph',
    'Philippians': 'nt/philip',
    'Colossians': 'nt/col',
    '1 Thessalonians': 'nt/1-thes',
    'Hebrews': 'nt/heb',
    'James': 'nt/james',
    'Peter': 'nt/1-pet',
    'Jude': 'nt/jude',
    'Genesis': 'ot/gen',
    'Exodus': 'ot/ex',
    'Leviticus': 'ot/lev',
    'Numbers': 'ot/num',
    'Deuteronomy': 'ot/deut',
    'Joshua': 'ot/josh',
    'Judges': 'ot/judg',
    'Ruth': 'ot/ruth',
    '1 Samuel': 'ot/1-sam',
    '2 Samuel': 'ot/2-sam',
    '1 Kings': 'ot/1-kgs',
    '2 Kings': 'ot/2-kgs',
    '1 Chronicles': 'ot/1-chr',
    '2 Chronicles': 'ot/2-chr',
    'Ezra': 'ot/ezra',
    'Nehemiah': 'ot/nehem',
    'Esther': 'ot/esth',
    'Job': 'ot/job',
    'Psalms': 'ot/ps',
    'Proverbs': 'ot/prov',
    'Ecclesiastes': 'ot/eccl',
    'Song of Solomon': 'ot/song',
    'Isaiah': 'ot/isa',
    'Jeremiah': 'ot/jer',
    'Lamentations': 'ot/lam',
    'Ezekiel': 'ot/ezek',
    'Daniel': 'ot/dan',
    'Hosea': 'ot/hosea',
    'Joel': 'ot/joel',
    'Amos': 'ot/amos',
    'Obadiah': 'ot/obad',
    'Jonah': 'ot/jonah',
    'Micah': 'ot/micah',
    'Nahum': 'ot/nahum',
    'Habakkuk': 'ot/hab',
    'Zephaniah': 'ot/zeph',
    'Haggai': 'ot/hag',
    'Zechariah': 'ot/zech',
    'Malachi': 'ot/mal',
  };
  // Example: D&C 132:1,40,45; Jacob 2:27-30
  // Split by semicolon for multiple refs
  return ref.split(';').map(part => {
    const match = part.trim().match(/^([A-Za-z0-9 &]+)\s+(\d+)(?::([\d,\-]+))?$/);
    if (!match) return part.trim();
    const book = match[1].trim();
    const chapter = match[2];
    const verses = match[3] ? match[3].replace(/\s/g, '') : '';
    const urlBook = bookMap[book] || book.toLowerCase().replace(/\s/g, '-');
    let url = `https://www.churchofjesuschrist.org/study/scriptures/${urlBook}/${chapter}`;
    if (verses) url += `?id=${verses}`;
    return `<a href="${url}" target="_blank" rel="noopener">${part.trim()}</a>`;
  }).join('; ');
}

function linkScriptures(html) {
  // Replace <span class="scripture">...</span> with linked version
  return html.replace(/<span class="scripture">(.*?)<\/span>/g, (m, ref) => {
    return `<span class="scripture">${scriptureToLink(ref)}</span>`;
  });
}

function renderEntry(idx) {
  const e = entries[idx];
  // Parse date string as YYYY-MM-DD to avoid timezone issues
  const [year, month, day] = e.date.split('-');
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const formattedDate = `${months[parseInt(month, 10) - 1]} ${parseInt(day, 10)}, ${year}`;
  entryDiv.innerHTML = `
    <div class="date">${formattedDate}</div>
    <h2>${e.title}</h2>
    <div class="entry-content">${linkScriptures(e.content)}</div>
  `;
  prevBtn.disabled = idx === 0;
  nextBtn.disabled = idx === entries.length - 1;
}

prevBtn.onclick = () => {
  if (current > 0) renderEntry(--current);
};
nextBtn.onclick = () => {
  if (current < entries.length - 1) renderEntry(++current);
};

// Initial render
renderEntry(current);