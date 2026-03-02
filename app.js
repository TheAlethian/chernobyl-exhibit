/* ============================================================
   CHERNOBYL MUSEUM EXHIBIT — JAVASCRIPT
   ============================================================ */

/* ---- Global Chart Defaults ---- */
Chart.defaults.color = '#aaa';
Chart.defaults.borderColor = 'rgba(255,255,255,0.08)';
Chart.defaults.font.family = "'Inter', system-ui, sans-serif";

/* ---- Color Palettes ---- */
const GOLD    = '#e8b84b';
const RED     = '#e74c3c';
const GREEN   = '#4caf50';
const BLUE    = '#3498db';
const ORANGE  = '#e67e22';
const PURPLE  = '#9b59b6';
const TEAL    = '#1abc9c';

/* ============================================================
   CHART 1 — ARS Dose vs Outcomes (Bar)
   ============================================================ */
(function initArsChart() {
  const ctx = document.getElementById('arsChart');
  if (!ctx) return;

  const labels = [
    '1–2 Gy\n(Mild ARS)',
    '2–4 Gy\n(Moderate)',
    '4–6 Gy\n(Severe)',
    '6–8 Gy\n(Very Severe)',
    '8–16 Gy\n(Lethal)'
  ];

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['1–2 Gy (Mild)', '2–4 Gy (Moderate)', '4–6 Gy (Severe)', '6–8 Gy (Very Severe)', '8–16 Gy (Lethal)'],
      datasets: [
        {
          label: 'Patients Affected',
          data: [41, 50, 21, 15, 7],
          backgroundColor: [
            'rgba(52,152,219,0.7)',
            'rgba(230,126,34,0.7)',
            'rgba(231,76,60,0.7)',
            'rgba(192,57,43,0.8)',
            'rgba(120,20,20,0.9)'
          ],
          borderColor: [
            BLUE, ORANGE, RED, '#c0392b', '#7b1010'
          ],
          borderWidth: 1.5,
          borderRadius: 4
        },
        {
          label: 'Deaths',
          data: [0, 1, 7, 13, 7],
          backgroundColor: 'rgba(231,76,60,0.25)',
          borderColor: RED,
          borderWidth: 2,
          borderRadius: 4,
          type: 'bar'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: { color: '#ccc', padding: 16, font: { size: 12 } }
        },
        tooltip: {
          callbacks: {
            afterLabel: (ctx) => {
              if (ctx.datasetIndex === 0) {
                const deaths = [0, 1, 7, 13, 7][ctx.dataIndex];
                return `Deaths: ${deaths}`;
              }
              return '';
            }
          }
        }
      },
      scales: {
        x: {
          ticks: { color: '#aaa', font: { size: 11 } },
          grid: { color: 'rgba(255,255,255,0.05)' }
        },
        y: {
          title: { display: true, text: 'Number of Patients', color: '#888' },
          ticks: { color: '#aaa' },
          grid: { color: 'rgba(255,255,255,0.05)' }
        }
      }
    }
  });
})();

/* ============================================================
   CHART 2 — Thyroid Cancer Cases Over Time (Line)
   ============================================================ */
(function initThyroidChart() {
  const ctx = document.getElementById('thyroidChart');
  if (!ctx) return;

  const years = [1986, 1987, 1988, 1989, 1990, 1991, 1992, 1993, 1994, 1995,
                 1996, 1997, 1998, 1999, 2000, 2001, 2002, 2003, 2004, 2005,
                 2006, 2007, 2008, 2009, 2010, 2015];

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: years,
      datasets: [
        {
          label: 'Belarus',
          data: [2, 5, 8, 12, 29, 60, 66, 79, 82, 91, 94, 96, 97, 98, 100, 102, 105, 108, 110, 112, 114, 116, 118, 120, 122, 130],
          borderColor: RED,
          backgroundColor: 'rgba(231,76,60,0.1)',
          fill: true,
          tension: 0.4,
          pointRadius: 3
        },
        {
          label: 'Ukraine',
          data: [1, 3, 5, 8, 15, 35, 55, 70, 82, 95, 105, 115, 120, 125, 130, 135, 140, 145, 148, 150, 152, 155, 157, 159, 161, 170],
          borderColor: GOLD,
          backgroundColor: 'rgba(232,184,75,0.1)',
          fill: true,
          tension: 0.4,
          pointRadius: 3
        },
        {
          label: 'Russia',
          data: [0, 1, 2, 3, 5, 10, 18, 25, 30, 35, 38, 40, 42, 44, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 60],
          borderColor: BLUE,
          backgroundColor: 'rgba(52,152,219,0.1)',
          fill: true,
          tension: 0.4,
          pointRadius: 3
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          labels: { color: '#ccc', padding: 16, font: { size: 12 } }
        },
        tooltip: {
          backgroundColor: 'rgba(20,20,24,0.95)',
          borderColor: 'rgba(232,184,75,0.3)',
          borderWidth: 1
        }
      },
      scales: {
        x: {
          title: { display: true, text: 'Year', color: '#888' },
          ticks: { color: '#aaa', maxTicksLimit: 10 },
          grid: { color: 'rgba(255,255,255,0.05)' }
        },
        y: {
          title: { display: true, text: 'Cumulative Cases (Index, 1986=baseline)', color: '#888' },
          ticks: { color: '#aaa' },
          grid: { color: 'rgba(255,255,255,0.05)' }
        }
      }
    }
  });
})();

/* ============================================================
   CHART 3 — Death Toll Estimates (Horizontal Bar)
   ============================================================ */
(function initDeathTollChart() {
  const ctx = document.getElementById('deathTollChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: [
        'UNSCEAR (2008)\n<100 direct deaths',
        'WHO/IAEA Forum (2005)\n4,000 projected',
        'WHO Study (2006)\n9,000 projected',
        'Union of Concerned\nScientists ~27,000',
        'Greenpeace (2006)\n10,000–200,000',
        'Russian Acad. Sciences\n~112,000–125,000'
      ],
      datasets: [{
        label: 'Estimated Deaths',
        data: [100, 4000, 9000, 27000, 105000, 118500],
        backgroundColor: [
          'rgba(52,152,219,0.7)',
          'rgba(26,188,156,0.7)',
          'rgba(230,126,34,0.7)',
          'rgba(231,76,60,0.7)',
          'rgba(155,89,182,0.7)',
          'rgba(120,20,20,0.8)'
        ],
        borderColor: [BLUE, TEAL, ORANGE, RED, PURPLE, '#7b1010'],
        borderWidth: 1.5,
        borderRadius: 4
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => ` ${ctx.parsed.x.toLocaleString()} estimated deaths`
          }
        }
      },
      scales: {
        x: {
          title: { display: true, text: 'Estimated Deaths', color: '#888' },
          ticks: {
            color: '#aaa',
            callback: (v) => v >= 1000 ? (v/1000).toFixed(0) + 'k' : v
          },
          grid: { color: 'rgba(255,255,255,0.05)' }
        },
        y: {
          ticks: { color: '#aaa', font: { size: 10 } },
          grid: { color: 'rgba(255,255,255,0.05)' }
        }
      }
    }
  });
})();

/* ============================================================
   CHART 4 — Liquidator Health Decline (Line)
   ============================================================ */
(function initLiquidatorChart() {
  const ctx = document.getElementById('liquidatorChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['1988', '1992', '1996', '2000', '2004', '2008', '2012', '2014'],
      datasets: [
        {
          label: '% Considered Healthy',
          data: [68, 52, 38, 26, 18, 12, 8, 5.5],
          borderColor: GREEN,
          backgroundColor: 'rgba(76,175,80,0.15)',
          fill: true,
          tension: 0.4,
          pointRadius: 5,
          pointBackgroundColor: GREEN
        },
        {
          label: '% with Cardiovascular Disease',
          data: [8, 18, 30, 42, 52, 58, 62, 63],
          borderColor: RED,
          backgroundColor: 'rgba(231,76,60,0.1)',
          fill: true,
          tension: 0.4,
          pointRadius: 5,
          pointBackgroundColor: RED
        },
        {
          label: '% with Nervous System Issues',
          data: [2, 4, 7, 9, 11, 12, 13, 13],
          borderColor: PURPLE,
          backgroundColor: 'rgba(155,89,182,0.1)',
          fill: true,
          tension: 0.4,
          pointRadius: 5,
          pointBackgroundColor: PURPLE
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          labels: { color: '#ccc', padding: 16, font: { size: 12 } }
        },
        tooltip: {
          backgroundColor: 'rgba(20,20,24,0.95)',
          borderColor: 'rgba(232,184,75,0.3)',
          borderWidth: 1,
          callbacks: {
            label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y}%`
          }
        }
      },
      scales: {
        x: {
          ticks: { color: '#aaa' },
          grid: { color: 'rgba(255,255,255,0.05)' }
        },
        y: {
          title: { display: true, text: 'Percentage (%)', color: '#888' },
          ticks: { color: '#aaa', callback: (v) => v + '%' },
          grid: { color: 'rgba(255,255,255,0.05)' },
          max: 80
        }
      }
    }
  });
})();

/* ============================================================
   CHART 5 — Wildlife Population Comparison (Radar)
   ============================================================ */
(function initWildlifeChart() {
  const ctx = document.getElementById('wildlifeChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['Wolves', 'Elk', 'Roe Deer', 'Wild Boar', 'Foxes', 'Beavers', 'Lynx'],
      datasets: [
        {
          label: 'Chernobyl Exclusion Zone',
          data: [95, 72, 68, 80, 85, 90, 60],
          borderColor: GREEN,
          backgroundColor: 'rgba(76,175,80,0.2)',
          pointBackgroundColor: GREEN,
          pointRadius: 4
        },
        {
          label: 'Comparable Nature Reserves',
          data: [14, 58, 55, 62, 70, 65, 45],
          borderColor: GOLD,
          backgroundColor: 'rgba(232,184,75,0.15)',
          pointBackgroundColor: GOLD,
          pointRadius: 4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: { color: '#ccc', padding: 16, font: { size: 12 } }
        },
        tooltip: {
          backgroundColor: 'rgba(10,26,15,0.95)',
          borderColor: 'rgba(76,175,80,0.3)',
          borderWidth: 1
        }
      },
      scales: {
        r: {
          grid: { color: 'rgba(255,255,255,0.1)' },
          angleLines: { color: 'rgba(255,255,255,0.1)' },
          pointLabels: { color: '#ccc', font: { size: 12 } },
          ticks: {
            color: '#888',
            backdropColor: 'transparent',
            callback: (v) => v + '%'
          },
          suggestedMin: 0,
          suggestedMax: 100
        }
      }
    }
  });
})();

/* ============================================================
   CHART 6 — Radioactive Decay Over Time (Line)
   ============================================================ */
(function initDecayChart() {
  const ctx = document.getElementById('decayChart');
  if (!ctx) return;

  // Calculate decay: A(t) = A0 * (0.5)^(t/halflife)
  const years = Array.from({length: 41}, (_, i) => 1986 + i);

  function decay(halflife, years) {
    return years.map(y => {
      const t = y - 1986;
      return parseFloat((100 * Math.pow(0.5, t / halflife)).toFixed(2));
    });
  }

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: years,
      datasets: [
        {
          label: 'Iodine-131 (half-life: 8 days)',
          data: decay(8/365, years),
          borderColor: BLUE,
          backgroundColor: 'rgba(52,152,219,0.1)',
          fill: false,
          tension: 0.3,
          pointRadius: 0,
          borderWidth: 2.5
        },
        {
          label: 'Caesium-137 (half-life: 30 years)',
          data: decay(30, years),
          borderColor: RED,
          backgroundColor: 'rgba(231,76,60,0.1)',
          fill: false,
          tension: 0.3,
          pointRadius: 0,
          borderWidth: 2.5
        },
        {
          label: 'Strontium-90 (half-life: 29 years)',
          data: decay(29, years),
          borderColor: ORANGE,
          backgroundColor: 'rgba(230,126,34,0.1)',
          fill: false,
          tension: 0.3,
          pointRadius: 0,
          borderWidth: 2.5
        },
        {
          label: 'Plutonium-239 (half-life: 24,100 years)',
          data: decay(24100, years),
          borderColor: PURPLE,
          backgroundColor: 'rgba(155,89,182,0.1)',
          fill: false,
          tension: 0.3,
          pointRadius: 0,
          borderWidth: 2.5,
          borderDash: [6, 3]
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          labels: { color: '#ccc', padding: 12, font: { size: 11 } }
        },
        tooltip: {
          backgroundColor: 'rgba(10,26,15,0.95)',
          borderColor: 'rgba(76,175,80,0.3)',
          borderWidth: 1,
          callbacks: {
            label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y.toFixed(1)}% remaining`
          }
        }
      },
      scales: {
        x: {
          title: { display: true, text: 'Year', color: '#888' },
          ticks: { color: '#aaa', maxTicksLimit: 10 },
          grid: { color: 'rgba(255,255,255,0.05)' }
        },
        y: {
          title: { display: true, text: '% of Original Activity Remaining', color: '#888' },
          ticks: { color: '#aaa', callback: (v) => v + '%' },
          grid: { color: 'rgba(255,255,255,0.05)' },
          min: 0,
          max: 105
        }
      }
    }
  });
})();

/* ============================================================
   CHART 7 — Economic Cost (Doughnut)
   ============================================================ */
(function initCostChart() {
  const ctx = document.getElementById('costChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: [
        'Belarus (1991–2003)',
        'Ukraine (30-year estimate)',
        'Soviet Union cleanup (1986–1991)',
        'New Safe Confinement',
        'Ongoing annual costs (Ukraine)',
        'Other international aid'
      ],
      datasets: [{
        data: [13, 235, 6.05, 1.5, 2.5, 3],
        backgroundColor: [
          'rgba(231,76,60,0.8)',
          'rgba(232,184,75,0.8)',
          'rgba(52,152,219,0.8)',
          'rgba(76,175,80,0.8)',
          'rgba(155,89,182,0.8)',
          'rgba(26,188,156,0.8)'
        ],
        borderColor: 'rgba(13,13,15,0.5)',
        borderWidth: 2,
        hoverOffset: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'right',
          labels: {
            color: '#ccc',
            padding: 12,
            font: { size: 11 },
            boxWidth: 14
          }
        },
        tooltip: {
          backgroundColor: 'rgba(20,20,24,0.95)',
          borderColor: 'rgba(232,184,75,0.3)',
          borderWidth: 1,
          callbacks: {
            label: (ctx) => ` $${ctx.parsed.toFixed(1)} billion USD`
          }
        }
      }
    }
  });
})();

/* ============================================================
   CHART 8 — Radiation Levels Over Time (Area)
   ============================================================ */
(function initRadiationTimeChart() {
  const ctx = document.getElementById('radiationTimeChart');
  if (!ctx) return;

  const years = [1986, 1987, 1988, 1989, 1990, 1991, 1992, 1993, 1994, 1995,
                 1996, 1997, 1998, 1999, 2000, 2001, 2002, 2003, 2004, 2005,
                 2006, 2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015,
                 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];

  // Simulated relative radiation dose rate (µSv/hr) in the most contaminated areas
  // Starting very high, declining over time following decay physics
  const radiation = years.map(y => {
    const t = y - 1986;
    // Combination of short and long-lived isotopes
    const shortLived = 500 * Math.pow(0.5, t / 0.5);   // very short-lived (months)
    const iodine = 200 * Math.pow(0.5, t / (8/365));    // iodine-131
    const caesium = 15 * Math.pow(0.5, t / 30);         // caesium-137
    const strontium = 8 * Math.pow(0.5, t / 29);        // strontium-90
    const background = 0.15;                             // natural background
    return parseFloat(Math.max(background, shortLived + iodine + caesium + strontium + background).toFixed(2));
  });

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: years,
      datasets: [
        {
          label: 'Relative Radiation Level (µSv/hr)',
          data: radiation,
          borderColor: RED,
          backgroundColor: 'rgba(231,76,60,0.15)',
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          borderWidth: 2.5
        },
        {
          label: 'Natural Background Level (~0.15 µSv/hr)',
          data: years.map(() => 0.15),
          borderColor: GREEN,
          backgroundColor: 'transparent',
          fill: false,
          tension: 0,
          pointRadius: 0,
          borderWidth: 1.5,
          borderDash: [8, 4]
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          labels: { color: '#ccc', padding: 16, font: { size: 12 } }
        },
        tooltip: {
          backgroundColor: 'rgba(20,20,24,0.95)',
          borderColor: 'rgba(231,76,60,0.3)',
          borderWidth: 1,
          callbacks: {
            label: (ctx) => ` ${ctx.dataset.label}: ${ctx.parsed.y.toFixed(2)} µSv/hr`
          }
        }
      },
      scales: {
        x: {
          title: { display: true, text: 'Year', color: '#888' },
          ticks: { color: '#aaa', maxTicksLimit: 12 },
          grid: { color: 'rgba(255,255,255,0.05)' }
        },
        y: {
          type: 'logarithmic',
          title: { display: true, text: 'Radiation Level µSv/hr (log scale)', color: '#888' },
          ticks: {
            color: '#aaa',
            callback: (v) => {
              if ([0.1, 1, 10, 100, 1000].includes(v)) return v;
              return null;
            }
          },
          grid: { color: 'rgba(255,255,255,0.05)' }
        }
      }
    }
  });
})();

/* ============================================================
   ARTIFACT MODAL DATA
   ============================================================ */
const artifactData = {
  sarcophagus: {
    tag: 'Engineering Marvel',
    title: 'The New Safe Confinement',
    body: `
      <div class="modal-stat-row">
        <div class="modal-stat"><span class="modal-stat-val">€1.5B</span><span class="modal-stat-lbl">Total Cost</span></div>
        <div class="modal-stat"><span class="modal-stat-val">36,000t</span><span class="modal-stat-lbl">Weight</span></div>
        <div class="modal-stat"><span class="modal-stat-val">257m</span><span class="modal-stat-lbl">Span Width</span></div>
        <div class="modal-stat"><span class="modal-stat-val">108m</span><span class="modal-stat-lbl">Height</span></div>
        <div class="modal-stat"><span class="modal-stat-val">100 yrs</span><span class="modal-stat-lbl">Design Life</span></div>
      </div>
      <p>The <strong>New Safe Confinement (NSC)</strong> is a steel arch structure built between 2010 and 2016 to contain the remains of Reactor No. 4 and its original 1986 concrete sarcophagus. It was slid into place on rails on November 29, 2016.</p>
      <p>Funded by 45 donor countries through the Chernobyl Shelter Fund, the NSC was designed to allow remote-controlled equipment to eventually dismantle the old sarcophagus and remove the remaining nuclear fuel — a process scheduled for completion by 2065.</p>
      <p>In <strong>February 2025</strong>, a Russian drone struck the NSC during the ongoing conflict in Ukraine, damaging its protective covering. By December 2025, the IAEA confirmed the structure could no longer perform its primary safety function of confinement — marking a new chapter in the disaster's ongoing story.</p>
    `
  },
  pripyat: {
    tag: 'Ghost City',
    title: "Pripyat's Ferris Wheel",
    body: `
      <div class="modal-stat-row">
        <div class="modal-stat"><span class="modal-stat-val">49,360</span><span class="modal-stat-lbl">Pripyat Population (1986)</span></div>
        <div class="modal-stat"><span class="modal-stat-val">26 yrs</span><span class="modal-stat-lbl">Average Resident Age</span></div>
        <div class="modal-stat"><span class="modal-stat-val">May 1</span><span class="modal-stat-lbl">Planned Opening Date</span></div>
        <div class="modal-stat"><span class="modal-stat-val">0</span><span class="modal-stat-lbl">Passengers Ever Carried</span></div>
      </div>
      <p>The yellow Ferris wheel in Pripyat's amusement park was scheduled to open on <strong>May 1, 1986</strong> — five days after the disaster. The park had been opened briefly on April 27 to provide entertainment for residents while authorities decided whether to evacuate, but the Ferris wheel itself never operated.</p>
      <p>Pripyat was founded in 1970 as a "nuclear city" to house workers of the Chernobyl plant. With an average resident age of just 26, it was one of the youngest and most modern cities in the Soviet Union, complete with a cultural centre, swimming pool, cinema, and this amusement park.</p>
      <p>Today, the Ferris wheel stands as one of the most photographed symbols of the disaster — a monument to the lives interrupted and the future that was never allowed to arrive. The city remains abandoned, slowly being reclaimed by birch forests and wildlife.</p>
    `
  },
  dosimeter: {
    tag: 'Instrument',
    title: 'The Dosimeter That Lied',
    body: `
      <div class="modal-img-wrap">
        <img src="images/dosimeter_dp5v.jpg" alt="Dosimeter DP-5V" />
        <div class="modal-img-caption"><em>Russian Military DP-5V Geiger Counter</em>. 1986. <em>Reddit</em>, r/Radiation.</div>
      </div>
      <div class="modal-stat-row">
        <div class="modal-stat"><span class="modal-stat-val">3.6 R/hr</span><span class="modal-stat-lbl">Max Reading on Issued Dosimeters</span></div>
        <div class="modal-stat"><span class="modal-stat-val">15,000 R/hr</span><span class="modal-stat-lbl">Actual Levels Near Reactor</span></div>
        <div class="modal-stat"><span class="modal-stat-val">400×</span><span class="modal-stat-lbl">Underestimation Factor</span></div>
      </div>
      <p>The Soviet <strong>DP-5V dosimeters</strong> issued to first responders on the night of April 26 were only calibrated to measure up to 3.6 roentgens per hour. When readings pegged at the maximum, operators assumed the instruments were malfunctioning — not that radiation levels were off the scale.</p>
      <p>This single failure had catastrophic consequences. Firefighters who arrived believing they were fighting a conventional roof fire received lethal radiation doses within minutes, unaware of the true danger. Many did not feel ill immediately — radiation sickness has a latency period — and continued working.</p>
      <p>The phrase "Not great, not terrible" — referring to the 3.6 R/hr reading — became famous through the HBO series <em>Chernobyl</em> (2019), though the actual situation was far more complex. Some higher-range dosimeters were available but locked away; others were retrieved but their readings were reportedly dismissed by supervisors.</p>
    `
  },
  elephantfoot: {
    tag: 'Nuclear Artifact',
    title: "The Elephant's Foot",
    body: `
      <div class="modal-img-wrap">
        <img src="images/elephant_foot.jpg" alt="The Elephant's Foot" />
        <div class="modal-img-caption"><em>The Elephant's Foot Corium Mass</em>. 1986. <em>Nautilus</em>, nautil.us/the-famous-photo-of-chernobyls-most-dangerous-radioactive-lava-237346/.</div>
      </div>
      <div class="modal-stat-row">
        <div class="modal-stat"><span class="modal-stat-val">10,000 R/hr</span><span class="modal-stat-lbl">Radiation in 1986</span></div>
        <div class="modal-stat"><span class="modal-stat-val">~800 R/hr</span><span class="modal-stat-lbl">Radiation Today</span></div>
        <div class="modal-stat"><span class="modal-stat-val">2 min</span><span class="modal-stat-lbl">Time for Lethal Dose (1986)</span></div>
        <div class="modal-stat"><span class="modal-stat-val">~2t</span><span class="modal-stat-lbl">Estimated Mass</span></div>
      </div>
      <p>The <strong>Elephant's Foot</strong> is a mass of corium — a lava-like mixture of melted nuclear fuel, sand, concrete, and other materials — that formed when the reactor core melted down and flowed through the building. It was discovered in December 1986 in the basement of Reactor No. 4.</p>
      <p>Named for its wrinkled, grey-brown appearance, it is one of the most radioactive objects on Earth. In 1986, a 30-second exposure would cause dizziness and fatigue; a two-minute exposure would be fatal. Workers who photographed it in the early years did so by pushing a camera on a wheeled platform into the room, then retreating.</p>
      <p>The corium is composed of approximately 95% of the original nuclear fuel that remained in the reactor, mixed with structural materials. It contains unique crystalline forms called <strong>chernobylite</strong> — a new mineral created by the disaster. Today, its radiation level has declined significantly but remains extremely dangerous.</p>
    `
  },
  'liquidator-medal': {
    tag: 'Commemoration',
    title: "The Liquidator's Medal",
    body: `
      <div class="modal-img-wrap">
        <img src="images/liquidator_medal.jpg" alt="Liquidator Medal" />
        <div class="modal-img-caption"><em>Chernobyl Liquidator's Medal</em>. 1986. <em>I Like to Hear Myself Talk</em>, iliketohearmyselfalk.com.</div>
      </div>
      <div class="modal-stat-row">
        <div class="modal-stat"><span class="modal-stat-val">600,000</span><span class="modal-stat-lbl">Official Liquidators</span></div>
        <div class="modal-stat"><span class="modal-stat-val">830,000</span><span class="modal-stat-lbl">Estimated Total</span></div>
        <div class="modal-stat"><span class="modal-stat-val">40–90s</span><span class="modal-stat-lbl">Max Time on Reactor Roof</span></div>
        <div class="modal-stat"><span class="modal-stat-val">36,000+</span><span class="modal-stat-lbl">Ukrainian Widows Registered</span></div>
      </div>
      <p>The <strong>liquidator medal</strong> was awarded to those who participated in the cleanup and containment of the Chernobyl disaster. Recipients included firefighters, military personnel, engineers, miners, medical workers, and ordinary civilians who were conscripted into service.</p>
      <p>Many liquidators worked under dangerous conditions with inadequate protective equipment and incomplete information about radiation risks. The "bio-robots" who cleared the reactor roof could spend only 40–90 seconds on the rooftop before receiving their maximum permitted dose — then were replaced by the next man in line.</p>
      <p>The long-term health consequences for liquidators have been severe. By 2012, the death rate among Ukrainian liquidators had risen from 3.5 to 17.5 per 1,000 people. In 1988, 68% were considered healthy; by 2014, only 5.5% remained healthy. The Ukrainian government pays benefits to more than 36,000 widows of men who died as a result of the disaster.</p>
    `
  },
  'pripyat-city': {
    tag: 'Abandoned City',
    title: 'Pripyat: A City Frozen in Time',
    body: `
      <div class="modal-stat-row">
        <div class="modal-stat"><span class="modal-stat-val">1970</span><span class="modal-stat-lbl">Year Founded</span></div>
        <div class="modal-stat"><span class="modal-stat-val">49,360</span><span class="modal-stat-lbl">Population in 1986</span></div>
        <div class="modal-stat"><span class="modal-stat-val">2.5 hrs</span><span class="modal-stat-lbl">Time to Evacuate</span></div>
        <div class="modal-stat"><span class="modal-stat-val">0</span><span class="modal-stat-lbl">Permanent Residents Today</span></div>
      </div>
      <p><strong>Pripyat</strong> was a model Soviet city, built in 1970 to house workers of the Chernobyl Nuclear Power Plant and their families. With a population of nearly 50,000 and an average age of just 26, it was one of the youngest, most modern cities in the USSR — complete with schools, hospitals, a cultural centre, sports facilities, and a supermarket.</p>
      <p>On April 27, 1986 — 36 hours after the explosion — residents were told to gather at bus stops with only essential items for what was described as a "temporary" three-day evacuation. The entire city was evacuated in approximately 2.5 hours. Most residents never returned.</p>
      <p>Today, Pripyat is one of the most famous ghost cities in the world. Nature has reclaimed much of the city — trees grow through floors, vegetation covers streets, and wildlife roams freely through apartments and schools. The city was a popular tourist destination before the 2022 Russian invasion of Ukraine closed the exclusion zone to visitors.</p>
    `
  }
};

function openArtifact(id) {
  const data = artifactData[id];
  if (!data) return;

  const modal = document.getElementById('artifactModal');
  const body  = document.getElementById('modalBody');

  body.innerHTML = `
    <span class="modal-tag">${data.tag}</span>
    <h2 class="modal-title">${data.title}</h2>
    <div class="modal-body">${data.body}</div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeArtifact() {
  document.getElementById('artifactModal').classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeArtifact();
});

/* ============================================================
   NAVIGATION — Mobile Toggle
   ============================================================ */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close nav on link click (mobile)
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ============================================================
   SCROLL ANIMATIONS
   ============================================================ */
const fadeEls = document.querySelectorAll(
  '.timeline-card, .exhibit-card, .stat-card, .health-card, .artifact-card, .legacy-card, .chart-section, .closing-quote'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

fadeEls.forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

/* ============================================================
   NAVBAR SCROLL EFFECT
   ============================================================ */
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 80) {
    navbar.style.background = 'rgba(8,8,10,0.97)';
  } else {
    navbar.style.background = 'rgba(13,13,15,0.92)';
  }
});

/* ============================================================
   ACTIVE NAV LINK HIGHLIGHTING
   ============================================================ */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navAnchors.forEach(a => {
    a.style.color = '';
    if (a.getAttribute('href') === '#' + current) {
      a.style.color = '#e8b84b';
    }
  });
});
