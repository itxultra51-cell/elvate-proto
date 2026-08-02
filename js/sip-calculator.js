/* ============================================================
   ELEVATE WEALTH SERVICES — SIP Calculator
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const monthlyInput = document.getElementById('monthlyInvestment');
  const returnInput = document.getElementById('expectedReturn');
  const durationInput = document.getElementById('investmentDuration');

  if (!monthlyInput || !returnInput || !durationInput) return;

  const monthlyValue = document.getElementById('monthlyValue');
  const returnValue = document.getElementById('returnValue');
  const durationValue = document.getElementById('durationValue');

  const totalInvested = document.getElementById('totalInvested');
  const estimatedReturns = document.getElementById('estimatedReturns');
  const futureValue = document.getElementById('futureValue');

  let doughnutChart = null;
  let areaChart = null;

  function formatCurrency(amount) {
    if (amount >= 10000000) {
      return '₹' + (amount / 10000000).toFixed(2) + ' Cr';
    } else if (amount >= 100000) {
      return '₹' + (amount / 100000).toFixed(2) + ' L';
    } else {
      return '₹' + amount.toLocaleString('en-IN');
    }
  }

  function calculateSIP() {
    const P = parseInt(monthlyInput.value);
    const r = parseFloat(returnInput.value) / 100 / 12; // Monthly rate
    const n = parseInt(durationInput.value) * 12; // Total months

    // SIP Future Value = P × [{(1 + r)^n - 1} / r] × (1 + r)
    const FV = P * (((Math.pow(1 + r, n) - 1) / r) * (1 + r));
    const invested = P * n;
    const returns = FV - invested;

    // Update display values
    monthlyValue.textContent = '₹' + parseInt(monthlyInput.value).toLocaleString('en-IN');
    returnValue.textContent = returnInput.value + '%';
    durationValue.textContent = durationInput.value + ' Yrs';

    // Animate result values
    animateValue(totalInvested, invested);
    animateValue(estimatedReturns, returns);
    animateValue(futureValue, FV);

    // Update charts
    updateDoughnutChart(invested, returns);
    updateAreaChart(P, r, parseInt(durationInput.value));
  }

  function animateValue(element, target) {
    const duration = 600;
    const start = parseInt(element.getAttribute('data-current') || '0');
    const startTime = performance.now();

    element.setAttribute('data-current', Math.round(target));

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (target - start) * easeOut);
      element.textContent = formatCurrency(current);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = formatCurrency(Math.round(target));
      }
    }

    requestAnimationFrame(update);
  }

  function updateDoughnutChart(invested, returns) {
    const ctx = document.getElementById('sipDoughnut');
    if (!ctx) return;

    const data = {
      labels: ['Invested Amount', 'Estimated Returns'],
      datasets: [{
        data: [invested, returns],
        backgroundColor: ['#2563EB', '#10B981'],
        borderColor: ['#FFFFFF', '#FFFFFF'],
        borderWidth: 3,
        hoverBorderWidth: 0,
        hoverOffset: 8
      }]
    };

    const options = {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '68%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 20,
            usePointStyle: true,
            pointStyle: 'circle',
            font: {
              family: 'Inter',
              size: 13,
              weight: '500'
            },
            color: '#64748B'
          }
        },
        tooltip: {
          backgroundColor: '#0F172A',
          titleFont: { family: 'Inter', size: 13 },
          bodyFont: { family: 'Inter', size: 12 },
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: function(context) {
              return context.label + ': ' + formatCurrency(context.parsed);
            }
          }
        }
      },
      animation: {
        animateRotate: true,
        duration: 800,
        easing: 'easeOutQuart'
      }
    };

    if (doughnutChart) {
      doughnutChart.data = data;
      doughnutChart.update('active');
    } else {
      doughnutChart = new Chart(ctx, { type: 'doughnut', data, options });
    }
  }

  function updateAreaChart(monthlyAmount, monthlyRate, years) {
    const ctx = document.getElementById('sipGrowth');
    if (!ctx) return;

    const labels = [];
    const investedData = [];
    const growthData = [];

    for (let y = 0; y <= years; y++) {
      labels.push('Year ' + y);
      const months = y * 12;
      const invested = monthlyAmount * months;
      const fv = months === 0 ? 0 : monthlyAmount * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
      investedData.push(Math.round(invested));
      growthData.push(Math.round(fv));
    }

    const data = {
      labels: labels,
      datasets: [
        {
          label: 'Total Value',
          data: growthData,
          borderColor: '#10B981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          fill: true,
          tension: 0.4,
          borderWidth: 2.5,
          pointRadius: 0,
          pointHoverRadius: 6,
          pointBackgroundColor: '#10B981',
          pointBorderColor: '#FFFFFF',
          pointBorderWidth: 2
        },
        {
          label: 'Invested Amount',
          data: investedData,
          borderColor: '#2563EB',
          backgroundColor: 'rgba(37, 99, 235, 0.08)',
          fill: true,
          tension: 0,
          borderWidth: 2,
          borderDash: [5, 5],
          pointRadius: 0,
          pointHoverRadius: 5,
          pointBackgroundColor: '#2563EB',
          pointBorderColor: '#FFFFFF',
          pointBorderWidth: 2
        }
      ]
    };

    const options = {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            font: { family: 'Inter', size: 11 },
            color: '#94A3B8',
            maxTicksLimit: 8
          }
        },
        y: {
          grid: {
            color: 'rgba(0,0,0,0.04)',
            drawBorder: false
          },
          ticks: {
            font: { family: 'Inter', size: 11 },
            color: '#94A3B8',
            callback: function(value) {
              return formatCurrency(value);
            },
            maxTicksLimit: 6
          }
        }
      },
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 20,
            usePointStyle: true,
            pointStyle: 'circle',
            font: { family: 'Inter', size: 12, weight: '500' },
            color: '#64748B'
          }
        },
        tooltip: {
          backgroundColor: '#0F172A',
          titleFont: { family: 'Inter', size: 13 },
          bodyFont: { family: 'Inter', size: 12 },
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: function(context) {
              return context.dataset.label + ': ' + formatCurrency(context.parsed.y);
            }
          }
        }
      },
      animation: {
        duration: 800,
        easing: 'easeOutQuart'
      }
    };

    if (areaChart) {
      areaChart.data = data;
      areaChart.update('active');
    } else {
      areaChart = new Chart(ctx, { type: 'line', data, options });
    }
  }

  // Event listeners
  monthlyInput.addEventListener('input', calculateSIP);
  returnInput.addEventListener('input', calculateSIP);
  durationInput.addEventListener('input', calculateSIP);

  // Update range track fill
  function updateRangeTrack(input) {
    const min = parseFloat(input.min);
    const max = parseFloat(input.max);
    const val = parseFloat(input.value);
    const percent = ((val - min) / (max - min)) * 100;
    input.style.background = `linear-gradient(to right, #2563EB 0%, #2563EB ${percent}%, #E2E8F0 ${percent}%, #E2E8F0 100%)`;
  }

  [monthlyInput, returnInput, durationInput].forEach(input => {
    input.addEventListener('input', () => updateRangeTrack(input));
    updateRangeTrack(input);
  });

  // Initial calculation
  calculateSIP();
});
