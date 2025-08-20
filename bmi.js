const metricFields = document.getElementById("metric-fields");
const imperialFields = document.getElementById("imperial-fields");
const unitRadios = document.querySelectorAll('input[name="unit"]');
const bmiResult = document.getElementById("bmi-result");

// TOGGLE BETWEEN METRIC & IMPERIAL
unitRadios.forEach((radio) => {
  radio.addEventListener("change", () => {
    const currentUnit = radio.value;

    if (currentUnit === "metric") {
      // Convert imperial values to metric
      const ft = parseFloat(imperialHeightFt.value) || 0;
      const inches = parseFloat(imperialHeightIn.value) || 0;
      const st = parseFloat(imperialWeightSt.value) || 0;
      const lbs = parseFloat(imperialWeightLb.value) || 0;

      const totalInches = ft * 12 + inches;
      const totalLbs = st * 14 + lbs;

      if (totalInches > 0) {
        metricHeight.value = (totalInches * 2.54).toFixed(1); // inches → cm
      } else {
        metricHeight.value = "";
      }

      if (totalLbs > 0) {
        metricWeight.value = (totalLbs * 0.45359237).toFixed(1); // lbs → kg
      } else {
        metricWeight.value = "";
      }

      metricFields.style.display = "grid";
      imperialFields.style.display = "none";
    } else {
      // Convert metric values to imperial
      const heightCm = parseFloat(metricHeight.value) || 0;
      const weightKg = parseFloat(metricWeight.value) || 0;

      if (heightCm > 0) {
        const totalInches = heightCm / 2.54;
        imperialHeightFt.value = Math.floor(totalInches / 12);
        imperialHeightIn.value = Math.round(totalInches % 12);
      } else {
        imperialHeightFt.value = "";
        imperialHeightIn.value = "";
      }

      if (weightKg > 0) {
        const totalLbs = weightKg / 0.45359237;
        imperialWeightSt.value = Math.floor(totalLbs / 14);
        imperialWeightLb.value = Math.round(totalLbs % 14);
      } else {
        imperialWeightSt.value = "";
        imperialWeightLb.value = "";
      }

      metricFields.style.display = "none";
      imperialFields.style.display = "grid";
    }

    calculateBMI(); // Recalculate BMI after conversion
  });
});

// INPUTS
const metricHeight = document.getElementById("metric-height");
const metricWeight = document.getElementById("metric-weight");

const imperialHeightFt = document.getElementById("imperial-height-ft");
const imperialHeightIn = document.getElementById("imperial-height-in");
const imperialWeightSt = document.getElementById("imperial-weight-st");
const imperialWeightLb = document.getElementById("imperial-weight-lb");

// Add input event listeners
[
  metricHeight,
  metricWeight,
  imperialHeightFt,
  imperialHeightIn,
  imperialWeightSt,
  imperialWeightLb,
].forEach((input) => input.addEventListener("input", calculateBMI));

function calculateBMI() {
  let bmi = null;
  let healthyRangeText = "";

  if (document.querySelector('input[name="unit"]:checked').value === "metric") {
    const heightCm = parseFloat(metricHeight.value);
    const weightKg = parseFloat(metricWeight.value);

    if (heightCm > 0 && weightKg > 0) {
      const heightM = heightCm / 100;
      bmi = weightKg / (heightM * heightM);
    }

    if (heightCm > 0) {
      healthyRangeText = getHealthyWeightRange("metric", heightCm / 100);
    }
  } else {
    const ft = parseFloat(imperialHeightFt.value) || 0;
    const inches = parseFloat(imperialHeightIn.value) || 0;
    const st = parseFloat(imperialWeightSt.value) || 0;
    const lbs = parseFloat(imperialWeightLb.value) || 0;

    const totalInches = ft * 12 + inches;
    const totalLbs = st * 14 + lbs;

    if (totalInches > 0 && totalLbs > 0) {
      bmi = (totalLbs / (totalInches * totalInches)) * 703;
    }

    if (totalInches > 0) {
      healthyRangeText = getHealthyWeightRange("imperial", totalInches);
    }
  }

  if (bmi !== null) {
    const category = getBMICategory(bmi);
    bmiResult.innerHTML = `<div class="user-bmi"><div class="calculated-bmi"><p class="result-intro">Your BMI is...</p> <span class="calculated-bmi">${bmi.toFixed(
      1
    )}</span></div> <div class="recomendation"><p class="result-text">Your BMI suggests you’re ${category}.\n${healthyRangeText}</p></div></div>`;
  }
}

function getBMICategory(bmi) {
  if (bmi < 18.5) return "underweight";
  if (bmi < 25) return "a healthy weight";
  if (bmi < 30) return "overweight";
  return "obese";
}

function getHealthyWeightRange(unit, height) {
  if (unit === "metric") {
    const min = 18.5 * height * height;
    const max = 24.9 * height * height;
    return `Your ideal weight is between <strong>${min.toFixed(
      1
    )}kg - ${max.toFixed(1)}kg.</strong>`;
  } else {
    const minLbs = (18.5 * height * height) / 703;
    const maxLbs = (24.9 * height * height) / 703;

    const minSt = Math.floor(minLbs / 14);
    const minLb = Math.round(minLbs % 14);
    const maxSt = Math.floor(maxLbs / 14);
    const maxLb = Math.round(maxLbs % 14);

    return `Your ideal weight is between <strong>${minSt}st ${minLb}lbs - ${maxSt}st ${maxLb}lbs.</strong>`;
  }
}
