// Journal Entries (Expand as needed)
const entries = [
  {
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
      Read: Doctrine and Covenants 101 and 105.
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
      <span class="scripture">D&C 76:50-54; 95:8</span>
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
];
// Sort entries by date ascending
entries.sort((a, b) => a.date.localeCompare(b.date));

let current = 0;
const entryDiv = document.getElementById('entry');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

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
    <div class="entry-content">${e.content}</div>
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