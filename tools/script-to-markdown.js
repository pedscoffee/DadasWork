// Turns tools/script-pages.json into the readable recording scripts:
//   voice/SCRIPT.md        every page (the full script)
//   voice/SCRIPT-SHORT.md  pages 1-5 only (letters, sounds, numbers, cheers, hints): a quick first sitting
const fs = require('fs'), path = require('path');
const pages = require('./script-pages.json');
const words = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty','twenty-one','twenty-two','twenty-three','twenty-four','twenty-five','twenty-six','twenty-seven','twenty-eight','twenty-nine','thirty','thirty-one','thirty-two','thirty-three','thirty-four','thirty-five','thirty-six','thirty-seven','thirty-eight','thirty-nine','forty'];
const SHORT_PAGES = 5;

const HOW = [
    '- **Before you start:** Voice Memos on your phone. In the Settings app → Voice Memos, set **Audio Quality: Compressed**. Turn on **Do Not Disturb** so no notification sounds get recorded. Quiet room, phone about a foot away, same spot the whole time.',
    '- **Each page:** 👏 **clap once** (sharp), pause, say the page number ("Page five"), pause, then read the lines.',
    '- **After every line:** pause about **one second** (a slow "one-Mississippi"). The pauses are how the lines get cut apart.',
    '- **Messed up?** 👏 Clap and start **that page** over from line 1. The last complete take of the page is the one that\'s kept.',
    '- **Want to redo a page you already finished?** Don\'t go back mid-recording. Keep going, then make a separate short memo of just that page and tell me which page it is.',
    '- **Lines ending in "…"** are pieces that get glued to a word ("Find the word …" + "cat"). Say them like the middle of a sentence, without trailing off.',
    '- **Single words:** clear and friendly, like you\'re answering a question.',
    '- **Letter sounds:** short and clean ("buh", not "BUHHH"); hold the hissy ones (sss, mmm, fff) for about a second.',
];

function pageMd(p, pi) {
    let md = `\n## Page ${pi + 1}\n\n👏 **Clap once, then say "Page ${words[pi + 1]}."**\n\n`;
    p.lines.forEach((l, li) => {
        if (li === 0) md += `**${l.section}**${l.note ? ' · _' + l.note + '_' : ''}\n\n`;
        md += `${li + 1}. ${l.text}${l.hint ? ` · _${l.hint}_` : ''}\n`;
    });
    return md;
}
const count = (ps) => ps.reduce((n, p) => n + p.lines.length, 0);

function write(file, title, list, extra) {
    let md = `# ${title}\n\n## How to record\n\n${HOW.concat(extra).join('\n')}\n\n`;
    list.forEach(p => { md += pageMd(p, pages.indexOf(p)); });
    fs.writeFileSync(path.join(__dirname, '..', 'voice', file), md);
    console.log(file, count(list), 'lines,', md.length, 'chars');
}

const total = count(pages), short = pages.slice(0, SHORT_PAGES);
write('SCRIPT.md', "Dada's Work — Voice Script (full)", pages, [
    `- **In chunks is fine.** One memo per sitting; tell me which page each memo starts on. Pages 1–${SHORT_PAGES} make the biggest difference (see SCRIPT-SHORT.md). Lines that aren't recorded yet keep using the device voice.`,
    `- **When you're done,** send me the recording(s). ${total} lines, roughly 30–40 minutes in total.`,
]);
write('SCRIPT-SHORT.md', "Dada's Work — Voice Script (short first sitting: pages 1–" + SHORT_PAGES + ')', short, [
    `- **This is the first sitting:** letters, letter sounds, numbers, cheers and hints. ${count(short)} lines, about 10 minutes. These are heard the most, so they make the biggest difference.`,
    '- **When you\'re done,** send me the voice memo. The rest of the script (page 6 on) is in SCRIPT.md, whenever you want to do more.',
]);
