
// =========================================
// AUTOPRICE AI - FRONTEND JAVASCRIPT
// Existing prediction logic preserved
// =========================================


// ===== BACKEND SETTINGS =====


const API_BASE = (() => {
  const host = window.location.hostname;

  if (host === "localhost" || host === "127.0.0.1") {
    return "http://127.0.0.1:8000";
  }

  return "https://autoprice-ai-backend.onrender.com";
})();

const PREDICT_PATH = "/predict";



// Current year

const CURRENT_YEAR = new Date().getFullYear();


// Dropdown options

const OPTIONS = {
  brands: {
    "Ford": ["EcoSport", "Endeavour", "Figo"],
    "Honda": ["Amaze", "City", "Jazz", "WR-V"],
    "Hyundai": ["Creta", "Venue", "Verna", "i10", "i20"],
    "Kia": ["Carens", "Seltos", "Sonet"],
    "Mahindra": ["Bolero", "Scorpio", "Thar", "XUV300", "XUV500"],
    "Maruti": ["Baleno", "Brezza", "Dzire", "Swift", "WagonR"],
    "Renault": ["Duster", "Kwid", "Triber"],
    "Tata": ["Altroz", "Harrier", "Nexon", "Punch", "Tiago"],
    "Toyota": ["Etios", "Fortuner", "Glanza", "Innova"],
    "Volkswagen": ["Polo", "Taigun", "Vento"]
  },

  manufacture_year: Array.from(
    { length: CURRENT_YEAR - 2003 + 1 },
    (_, i) => CURRENT_YEAR - i
  ),

  sale_year: Array.from(
    { length: 11 },
    (_, i) => CURRENT_YEAR + i
  ),

  fuel_type: ["Petrol", "Diesel", "CNG", "Electric"],
  transmission: ["Manual", "Automatic"],
  owner_type: ["First", "Second", "Third", "Fourth_or_more"],
  body_type: ["SUV", "Sedan", "Hatchback", "MUV"],
  seats: [2, 4, 5, 6, 7, 8],
  seller_type: ["Dealer", "Individual", "Certified_Dealer"],
  city_tier: ["Metro", "Tier 2", "Tier 3"],
  insurance_status: ["Comprehensive", "Third Party", "Expired"],
  service_history: ["Full", "Partial", "Unavailable"],
  accident_history: ["No", "Minor", "Major"],
  color: ["White", "Black", "Silver", "Grey", "Blue", "Red", "Other"]
};


// =========================================
// DOM HELPERS
// =========================================

const $ = id => document.getElementById(id);


// Currency formatter

const inr = n => {
  const value = Number(n);

  return Number.isFinite(value)
    ? "₹" + Math.round(value).toLocaleString("en-IN")
    : "—";
};


// =========================================
// FORM FIELDS
// =========================================

const FIELDS = [
  ["brand", "Brand", "select", "Mahindra"],
  ["model", "Model", "select", "Scorpio"],
  ["manufacture_year", "Manufacture Year", "select", 2007],
  ["sale_year", "Selling Year", "select", CURRENT_YEAR],
  ["fuel_type", "Fuel Type", "select", "Diesel"],
  ["transmission", "Transmission", "select", "Automatic"],
  ["owner_type", "Owner Type", "select", "First"],
  ["body_type", "Body Type", "select", "SUV"],
  ["engine_cc", "Engine Capacity (cc)", "number", 2184],
  ["mileage_kmpl", "Mileage (km/l)", "number", 22.6],
  ["km_driven", "Kilometres Driven", "number", 74804],
  ["seats", "Seats", "select", 7],
  ["seller_type", "Seller Type", "select", "Dealer"],
  ["city_tier", "City Tier", "select", "Tier 3"],
  ["insurance_status", "Insurance Status", "select", "Comprehensive"],
  ["service_history", "Service History", "select", "Partial"],
  ["accident_history", "Accident History", "select", "No"],
  ["color", "Color", "select", "Blue"],
  ["asking_price", "Asking Price (₹)", "number", 480000]
];


// =========================================
// DROPDOWN HELPER
// =========================================

function fill(select, values, chosen) {

  select.replaceChildren(
    ...values.map(value => new Option(value, value))
  );

  if (values.map(String).includes(String(chosen))) {
    select.value = chosen;
  }
}


// =========================================
// FRONTEND TO BACKEND MAPPING
// =========================================

function prepareBackendData(data) {

  const backendData = { ...data };

  const cityTierMapping = {
    "Tier 2": "Tier_2",
    "Tier 3": "Tier_3"
  };

  const insuranceMapping = {
    "Third Party": "Third_Party"
  };

  if (cityTierMapping[backendData.city_tier]) {
    backendData.city_tier =
      cityTierMapping[backendData.city_tier];
  }

  if (insuranceMapping[backendData.insurance_status]) {
    backendData.insurance_status =
      insuranceMapping[backendData.insurance_status];
  }

  return backendData;
}


// =========================================
// NUMBER COUNT-UP ANIMATION
// Visual only - does not change predictions
// =========================================

function animateNumber(element, target, formatter, duration = 1200) {

  if (!element || !Number.isFinite(Number(target))) {
    return;
  }

  const finalValue = Number(target);

  const prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion) {
    element.textContent = formatter(finalValue);
    return;
  }

  const startTime = performance.now();

  function update(currentTime) {

    const elapsed = currentTime - startTime;

    const progress = Math.min(elapsed / duration, 1);

    // Smooth ease-out animation
    const easedProgress = 1 - Math.pow(1 - progress, 4);

    const currentValue =
      finalValue * easedProgress;

    element.textContent = formatter(currentValue);

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = formatter(finalValue);
    }
  }

  requestAnimationFrame(update);
}


// =========================================
// RESULT REVEAL ANIMATION
// =========================================

function revealElement(element) {

  if (!element) return;

  const prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion) return;

  element.animate(
    [
      {
        opacity: 0,
        transform: "translateY(9px)"
      },
      {
        opacity: 1,
        transform: "translateY(0)"
      }
    ],
    {
      duration: 550,
      easing: "ease-out",
      fill: "both"
    }
  );
}


// =========================================
// PRICE RANGE COUNT-UP ANIMATION
// =========================================

function animatePriceRange(element, lower, upper, duration = 1400) {

  if (!element) return;

  lower = Number(lower);
  upper = Number(upper);

  if (!Number.isFinite(lower) || !Number.isFinite(upper)) {
    element.textContent = "Not available";
    return;
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    element.textContent = `${inr(lower)} – ${inr(upper)}`;
    return;
  }

  const startTime = performance.now();

  function update(currentTime) {
    const progress = Math.min(
      (currentTime - startTime) / duration,
      1
    );

    const easedProgress = 1 - Math.pow(1 - progress, 3);

    const currentLower = lower * easedProgress;
    const currentUpper = upper * easedProgress;

    element.textContent = `${inr(currentLower)} – ${inr(currentUpper)}`;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      element.textContent = `${inr(lower)} – ${inr(upper)}`;
    }
  }

  requestAnimationFrame(update);
}


// =========================================
// DISPLAY PREDICTION RESULTS
// =========================================

function displayResults(out) {

  // 1. Predicted Price

  const predictedPrice = Number(out.predicted_price);

  animateNumber(
    $("price"),
    predictedPrice,
    inr,
    1400
  );


  // 2. Estimated Price Range
  const priceRange = out.price_range || {};
  const lowerRange = priceRange.lower_price ?? priceRange.min_price ?? out.lower_price;
  const upperRange = priceRange.upper_price ?? priceRange.max_price ?? out.upper_price;

  animatePriceRange(
    $("range"),
    lowerRange,
    upperRange,
    1000
  );

  // 3. Wear Index

  animateNumber(
    $("wear"),
    Number(out.wear_index),
    value => value.toFixed(2),
    1000
  );


  // 4. Condition Score

  animateNumber(
    $("score"),
    Number(out.condition_score),
    value => value.toFixed(2),
    1200
  );


  // 5. Price Fairness
  const fairness = out.price_fairness || {};
  const fair = $("fair");
  const fairnessStatus = fairness.status ?? out.price_fairness_status ?? "Unavailable";

  fair.textContent = fairnessStatus;

  const fairnessClass = {
    "Above Estimated Price": "above",
    "Fair Price": "fair",
    "Below Estimated Price": "below"
  };

  const statusClass = fairnessClass[fairnessStatus] || "";
  fair.className = "pill " + statusClass;
  revealElement(fair);

  // 6. Price Difference
  const differenceRaw = fairness.price_difference ?? out.price_difference;
  const difference = Number(differenceRaw);
  const differenceElement = $("price-difference");

  if (differenceRaw !== undefined && differenceRaw !== null && Number.isFinite(difference)) {
    animateNumber(
      differenceElement,
      difference,
      value => {
        const sign = value > 0 ? "+" : value < 0 ? "−" : "";
        return sign + inr(Math.abs(value));
      },
      1400
    );
    differenceElement.className = statusClass;
  } else {
    differenceElement.textContent = "Not available";
    differenceElement.className = "";
  }

  // 7. Demo Indicator

  if ($("demo")) {
    $("demo").hidden = !out.is_demo;
  }
}


// =========================================
// RESET RESULTS
// =========================================

function resetResults() {

  [
    "price",
    "range",
    "wear",
    "score",
    "fair",
    "price-difference"
  ].forEach(id => {
    if ($(id)) {
      $(id).textContent = "—";
    }
  });

  $("fair").className = "pill";

  $("price-difference").className = "";

  if ($("demo")) {
    $("demo").hidden = true;
  }
}


// =========================================
// BUTTON LOADING STATE
// =========================================

function setLoading(isLoading) {

  const button = $("submit");

  const buttonText = button.querySelector(".button-text");

  button.disabled = isLoading;

  if (isLoading) {

    buttonText.textContent = "Analysing Your Car...";

  } else {

    buttonText.textContent = "Estimate Car Value";
  }
}


// =========================================
// PREDICTION FUNCTION
// Existing API and prediction logic preserved
// =========================================

async function estimate(event) {

  if (event) event.preventDefault();

  const data = Object.fromEntries(
    new FormData($("form"))
  );


  // Convert numeric fields

  FIELDS.forEach(([name, , type]) => {

    if (type === "number") {
      data[name] = Number(data[name]);
    }

  });


  ["manufacture_year", "sale_year", "seats"].forEach(key => {
    data[key] = Number(data[key]);
  });


  // Validate years

  if (data.sale_year < data.manufacture_year) {

    $("error").textContent =
      "Selling Year cannot be before Manufacture Year.";

    return;
  }


  // Prepare backend data

  const backendData = prepareBackendData(data);

  $("error").textContent = "";

  setLoading(true);


  try {

    const res = await fetch(API_BASE + PREDICT_PATH, {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(backendData)

    });


    const out = await res.json();


    if (!res.ok) {

      throw new Error(

        Array.isArray(out.detail)

          ? out.detail.map(d =>
              `${d.loc.at(-1)}: ${d.msg}`
            ).join("; ")

          : out.detail || "Prediction failed"

      );
    }


    // Display prediction with visual animations

    displayResults(out);


    // Scroll to results

    if (event) {

      $("result").scrollIntoView({

        behavior: "smooth",

        block: "nearest"

      });

    }


  } catch (err) {


    // Reset result fields

    resetResults();


    $("error").textContent =
      "Could not estimate: " + err.message;


    console.error("Prediction Error:", err);


  } finally {

    setLoading(false);

  }
}


// =========================================
// INITIALIZE FORM
// =========================================

function init() {


  // Generate form fields

  $("fields").innerHTML = FIELDS.map(

    ([name, label, type, def]) => `

      <div class="field">

        <label for="${name}">
          ${label} <em>*</em>
        </label>

        ${
          type === "select"

            ? `<select id="${name}" name="${name}" required></select>`

            : `<input
                id="${name}"
                name="${name}"
                type="number"
                min="0"
                step="any"
                value="${def}"
                required
              >`
        }

      </div>

    `

  ).join("");


  // Fill dropdowns except Model

  FIELDS

    .filter(f => f[2] === "select" && f[0] !== "model")

    .forEach(([name, , , def]) => {

      fill(

        $(name),

        name === "brand"
          ? Object.keys(OPTIONS.brands)
          : OPTIONS[name],

        def

      );

    });


  // Dynamic model dropdown

  function updateModels(chosen) {

    const selectedBrand = $("brand").value;

    const availableModels = OPTIONS.brands[selectedBrand];

    fill(
      $("model"),
      availableModels,
      chosen || availableModels[0]
    );
  }


  updateModels("Scorpio");


  $("brand").addEventListener("change", () => {
    updateModels();
  });


  // Form submit event

  $("form").addEventListener("submit", estimate);

}


// =========================================
// NAVIGATION
// =========================================

function initNavigation() {

  const navLinks = document.querySelectorAll(".nav-links a");

  navLinks.forEach(link => {

    link.addEventListener("click", () => {

      navLinks.forEach(item => {
        item.classList.remove("active");
      });

      link.classList.add("active");

    });

  });

}


// =========================================
// FOOTER YEAR
// =========================================

function initFooter() {

  const yearElement = $("current-year");

  if (yearElement) {
    yearElement.textContent = CURRENT_YEAR;
  }

}


// =========================================
// START APPLICATION
// =========================================

function startApplication() {

  init();

  initNavigation();

  initFooter();

}


// Run application

startApplication();
