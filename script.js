/**
 * Mini-Course Checklist — Persists state to localStorage
 */

const STORAGE_KEY = "mini-course-checklist";
const TOTAL_ITEMS = 8;

function getState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Could not save checklist state:", e);
  }
}

function updateProgress() {
  const state = getState();
  const completed = Object.values(state).filter(Boolean).length;
  const fill = document.getElementById("progressFill");
  const text = document.getElementById("progressText");

  if (fill) fill.style.width = `${(completed / TOTAL_ITEMS) * 100}%`;
  if (text) text.textContent = `${completed} of ${TOTAL_ITEMS} completed`;
}

function initBrutalCuts() {
  const list = document.querySelector(".b-list");
  if (!list) return;

  const pruneEmptyItems = () => {
    const items = Array.from(list.children);
    items.forEach((li, index) => {
      const input = li.querySelector(".b-list-input");
      if (!input) return;
      const isLast = index === items.length - 1;
      if (!isLast && !input.value.trim()) {
        li.remove();
      }
    });
    renumberPlaceholders();
  };

  const renumberPlaceholders = () => {
    Array.from(list.children).forEach((li, index) => {
      const input = li.querySelector(".b-list-input");
      if (input) input.placeholder = `Item ${index + 1}`;
    });
  };

  const updatePlusButtons = () => {
    const items = Array.from(list.children);
    if (!items.length) return;

    items.forEach((li, index) => {
      const add = li.querySelector(".b-add-btn");
      if (add && index !== items.length - 1) {
        add.remove();
      }
    });

    const last = items[items.length - 1];
    if (!last) return;
    if (!last.querySelector(".b-add-btn")) {
      const row = last.querySelector(".b-list-row");
      if (!row) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "b-add-btn";
      btn.title = "Add item";
      btn.textContent = "+";
      row.appendChild(btn);
    }
  };

  const addItemAfter = (currentLi) => {
    pruneEmptyItems();
    const items = Array.from(list.children);
    const newItem = currentLi.cloneNode(true);
    newItem.classList.remove("b-list-item-cut");

    const newInput = newItem.querySelector(".b-list-input");
    const newCutBtn = newItem.querySelector(".b-cut-btn");
    const newAddBtn = newItem.querySelector(".b-add-btn");

    if (newInput) newInput.value = "";
    if (newCutBtn) {
      newCutBtn.classList.remove("b-cut-btn--active");
      newCutBtn.removeAttribute("aria-pressed");
    }
    if (newAddBtn) {
      newAddBtn.remove();
    }

    const next = currentLi.nextElementSibling;
    if (next) {
      list.insertBefore(newItem, next);
    } else {
      list.appendChild(newItem);
    }
    updatePlusButtons();
    renumberPlaceholders();

    const focusInput = newItem.querySelector(".b-list-input");
    if (focusInput) {
      focusInput.focus();
    }
  };

  // Initial clean-up of empty items (except last)
  pruneEmptyItems();
  updatePlusButtons();

  // Enter key in a list input adds a new item and focuses it
  list.addEventListener("keydown", (event) => {
    const input = event.target.closest(".b-list-input");
    if (input && list.contains(input) && event.key === "Enter") {
      event.preventDefault();
      const li = input.closest("li");
      if (li) addItemAfter(li);
    }
  });

  // Event delegation for all cut / add buttons
  list.addEventListener("click", (event) => {
    const cutBtn = event.target.closest(".b-cut-btn");
    if (cutBtn && list.contains(cutBtn)) {
      const li = cutBtn.closest("li");
      if (!li) return;
      const cut = li.classList.toggle("b-list-item-cut");
      cutBtn.classList.toggle("b-cut-btn--active", cut);
      cutBtn.setAttribute("aria-pressed", cut ? "true" : "false");
      return;
    }

    const addBtn = event.target.closest(".b-add-btn");
    if (addBtn && list.contains(addBtn)) {
      const currentLi = addBtn.closest("li");
      if (currentLi) addItemAfter(currentLi);
    }
  });
}

function init() {
  const state = getState();

  document.querySelectorAll(".checklist-item").forEach((item) => {
    const id = item.dataset.id;
    const checkbox = item.querySelector('input[type="checkbox"]');

    if (!checkbox) return;

    if (state[id]) checkbox.checked = true;

    checkbox.addEventListener("change", () => {
      const newState = { ...getState(), [id]: checkbox.checked };
      saveState(newState);
      updateProgress();
    });
  });

  updateProgress();
  initBrutalCuts();
}

document.addEventListener("DOMContentLoaded", init);
