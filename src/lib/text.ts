/** Keeps "X-ray", "check-up", "follow-up", "10 AM" and the start of "Do I …?" on one line. Input is our own copy, never visitor input. */
export const nb = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/X-rays?|(?:check|follow)-ups?/g, '<span style="white-space:nowrap">$&</span>').replace(/(?<=\d) (?=[AP]M\b)|(?<=\bDo) (?=I\b)/g, '&nbsp;');
