'use strict';

const dayOf = (ts) => new Date(ts).toISOString().slice(0, 10);

/**
 * What the Media tab shows: the images, files and GIFs on messages that are still on the board, and the files in
 * the Drop box (the black hole), together, newest first.
 *
 * messages     all live messages, oldest first (as MessageStore.sorted)
 * drops        the Drop box files still in it (any order): records of type 'drop', without the ones taken out.
 *              They are listed with source 'drop' and never archived, since they leave when the Drop box clears them.
 * isRemoved    true for messages that are deleted or hidden, whose media must not show
 * hasFile      whether this computer holds an attached file (by fingerprint)
 * hasGif       likewise for a GIF
 * loadState    for a hash this computer doesn't have: null, 'loading' or 'failed' (see Network.blobState)
 * retentionDays  attached files older than this many days are archived (so they're listed as such)
 * filter       'all', 'images' (pictures and GIFs) or 'files'
 * search       matches a file name or the sender's name
 */
function listMedia(messages, { isRemoved = () => false, hasFile = () => true, hasGif = () => true, loadState = () => null, retentionDays = 7, drops = [], filter = 'all', search = '', now = Date.now(), limit = 300 } = {}) {
  const cutoff = dayOf(now - retentionDays * 86400000);
  const needle = search.trim().toLowerCase();
  const all = [];
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i];
    if (!m.gif && !m.attachments) continue;
    if (isRemoved(m)) continue;
    const base = { source: 'chat', messageId: m.id, from: m.from, author: m.author, to: m.to, createdAt: m.createdAt };
    if (m.gif) {
      const present = hasGif(m.gif.hash);
      all.push({ ...base, key: `${m.id}:${m.gif.hash}`, kind: 'gif', name: 'GIF', hash: m.gif.hash, size: m.gif.size, w: m.gif.w, h: m.gif.h, present, load: present ? null : loadState(m.gif.hash), archived: false });
    }
    for (const a of m.attachments || []) {
      const present = hasFile(a.hash);
      const archived = dayOf(m.createdAt) < cutoff;
      all.push({
        ...base,
        key: `${m.id}:${a.hash}`,
        kind: a.kind,
        name: a.name,
        hash: a.hash,
        size: a.size,
        w: a.w,
        h: a.h,
        present,
        load: present || archived ? null : loadState(a.hash),
        archived,
      });
    }
  }
  for (const d of drops) {
    const f = d.file;
    const present = hasFile(f.hash);
    all.push({
      source: 'drop',
      dropId: d.id,
      messageId: null,
      from: d.from,
      author: d.author,
      to: null,
      createdAt: d.createdAt,
      key: `drop:${d.id}`,
      kind: f.kind,
      name: f.name,
      hash: f.hash,
      size: f.size,
      w: f.w,
      h: f.h,
      present,
      load: present ? null : loadState(f.hash),
      archived: false,
    });
  }
  // Newest first. The sort is stable, so the attachments of one message keep the order they were sent in.
  all.sort((a, b) => b.createdAt - a.createdAt);
  const matching = needle ? all.filter((x) => x.name.toLowerCase().includes(needle) || (x.author || '').toLowerCase().includes(needle)) : all;
  const isImage = (x) => x.kind === 'image' || x.kind === 'gif';
  const counts = { all: matching.length, images: matching.filter(isImage).length, files: matching.filter((x) => !isImage(x)).length };
  const shown = filter === 'images' ? matching.filter(isImage) : filter === 'files' ? matching.filter((x) => !isImage(x)) : matching;
  return { items: shown.slice(0, limit), counts, more: shown.length > limit };
}

module.exports = { listMedia };
