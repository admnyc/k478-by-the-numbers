(() => {
  'use strict';

  const endpoint = 'https://script.google.com/macros/s/AKfycbybiU8G9ZuIKWsPGfqxzOsA7BbIB0cfyZ-JaNYBkOYa_YxkyPlPCHJoe11HJK1VNg_d9A/exec';
  const validRate = value => Number.isFinite(value) && value >= 0 && value <= 100;

  function validRow(row, publicReport) {
    return row && /^\d{4}-\d{2}-\d{2}$/.test(row.date) && validRate(row.school) &&
      (!publicReport || validRate(row.city));
  }

  function mergeSeries(original, incoming, publicReport) {
    const updates = new Map(incoming.filter(row => validRow(row, publicReport)).map(row => [row.date, row]));
    for (const row of original) {
      // Public reports keep the first saved snapshot. INSIGHT shows the latest
      // verified entry while the original remains in the static archive.
      if (publicReport || !updates.has(row.date)) updates.set(row.date, row);
    }
    return [...updates.values()].sort((a,b) => a.date.localeCompare(b.date));
  }

  window.loadK478AttendanceHistory = async (insight, publicReports) => {
    try {
      const response = await fetch(endpoint, {credentials:'omit', signal:AbortSignal.timeout(5000)});
      if (!response.ok) return null;
      const feed = await response.json();
      if (feed.source !== 'K478 schoolwide attendance' || !Array.isArray(feed.insight) || !Array.isArray(feed.public)) return null;
      return {
        insight:mergeSeries(insight, feed.insight, false),
        public:mergeSeries(publicReports, feed.public, true)
      };
    } catch {
      // The site continues to display its original saved data.
      return null;
    }
  };
})();
