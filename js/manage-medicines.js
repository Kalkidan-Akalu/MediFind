const MEDICINES_STORAGE_KEY = "medifind_medicines";
const MEDICINE_OVERRIDES_KEY = "medifind_medicine_overrides";
const DELETED_MEDICINES_KEY = "medifind_deleted_medicines";
function loadMedicines() {
  const saved = localStorage.getItem(MEDICINES_STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}
function saveMedicines(medicines) {
  localStorage.setItem(MEDICINES_STORAGE_KEY, JSON.stringify(medicines));
}
function applySavedChanges() {
    const overrides = JSON.parse(
        localStorage.getItem(MEDICINE_OVERRIDES_KEY) || "{}"  );
    const deleted = JSON.parse(
        localStorage.getItem(DELETED_MEDICINES_KEY) || "[]"
    );
    document.querySelectorAll(".table-box table tbody tr").forEach(row => {
        const nameCell = row.children[0];
        if (!nameCell) return;
        const originalName = nameCell.textContent.trim();
        row.dataset.originalName = originalName;
        if (deleted.includes(originalName)) {
          if (!medId) {

    const deleted = JSON.parse(
        localStorage.getItem(DELETED_MEDICINES_KEY) || "[]"
    );

    const originalName = row.dataset.originalName || medName;

    if (!deleted.includes(originalName)) {
        deleted.push(originalName);
    }

    localStorage.setItem(
        DELETED_MEDICINES_KEY,
        JSON.stringify(deleted)
    );
}
            row.remove();
            return;
        }
        const saved = overrides[originalName];
        if (saved) {
            const link = nameCell.querySelector("a");
            if (link) {
                link.textContent = saved.name;
            } else {
                nameCell.textContent = saved.name;
            }
            row.children[2].textContent = `ETB ${saved.price}`;
            const badge = row.querySelector(".status");
            if (badge) {
                const isOut = saved.status === "out-of-stock";

                badge.textContent = isOut ? "Out of stock" : "Available";

                badge.className = `status ${
                    isOut ? "inactive-status" : "active-status"
                }`;
            }
        }
    });
}

let noticeTimer;

function showNotice(id) {
  const saved = document.getElementById("saved-notice");
  const deleted = document.getElementById("deleted-notice");
  if (saved) saved.style.display = "none";
  if (deleted) deleted.style.display = "none";

  const notice = document.getElementById(id);
  if (!notice) return;

  notice.style.display = "block";


  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => {
    notice.style.display = "none";
  }, 3500);
}

// Make the "Dismiss" links close the popup immediately
document.querySelectorAll("#saved-notice a, #deleted-notice a").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const popup = link.closest(".dash-box");
    if (popup) popup.style.display = "none";
    clearTimeout(noticeTimer);
  });
});
function wireRowActions(row) {
  const nameCell = row.children[0];
  const priceCell = row.children[2];
  const statusCell = row.children[3];

  const editForm = row.querySelector("details form.dash-form");
  if (editForm) {
    editForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const nameInput = editForm.querySelector('input[type="text"]');
      const priceInput = editForm.querySelector('input[type="number"]');
      const statusSelect = editForm.querySelector("select");

      const newName = nameInput ? nameInput.value.trim() : nameCell.innerText.trim();
      const newPrice = priceInput ? Number(priceInput.value) : 0;
      const isOut = statusSelect
        ? statusSelect.value.toLowerCase().includes("out")
        : false;

      const link = nameCell ? nameCell.querySelector("a") : null;
      if (link) {
        link.textContent = newName;
      } else if (nameCell) {
        nameCell.textContent = newName;
      }

      if (priceCell) priceCell.textContent = `ETB ${newPrice}`;

      const badge = statusCell ? statusCell.querySelector(".status") : null;
      if (badge) {
        badge.textContent = isOut ? "Out of stock" : "Available";
        badge.className = `status ${isOut ? "inactive-status" : "active-status"}`;
      }

      if (!row.dataset.medId) {

    const originalName = row.dataset.originalName;

    const overrides = JSON.parse(
        localStorage.getItem(MEDICINE_OVERRIDES_KEY) || "{}"
    );

    overrides[originalName] = {
        name: newName,
        price: newPrice,
        status: isOut ? "out-of-stock" : "available"
    };

    localStorage.setItem(
        MEDICINE_OVERRIDES_KEY,
        JSON.stringify(overrides)
    );
}

      const stored = loadMedicines();
      const idx = stored.findIndex((m) => m.id === Number(row.dataset.medId));
      if (idx !== -1) {
        stored[idx].name = newName;
        stored[idx].price = newPrice;
        stored[idx].status = isOut ? "out-of-stock" : "available";
        saveMedicines(stored);
      }

      const details = editForm.closest("details");
      if (details) details.removeAttribute("open");
      showNotice("saved-notice");
    });
  }

  const deleteForm = row.querySelector("details form:not(.dash-form)");
  if (deleteForm) {
    deleteForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const medId = Number(row.dataset.medId);
      const medName = nameCell ? nameCell.innerText.trim() : "";

      row.remove();

      const filtered = loadMedicines().filter((m) =>
        medId ? m.id !== medId : m.name !== medName
      );
      saveMedicines(filtered);

      showNotice("deleted-notice");
    });
  }
}

function appendStoredMedicines() {
  const firstTbody = document.querySelector(".table-box table tbody");
  if (!firstTbody) return;

  const existingNames = new Set(
    Array.from(document.querySelectorAll("table tbody tr")).map((tr) =>
      tr.children[0] ? tr.children[0].innerText.trim().toLowerCase() : ""
    )
  );

  const stored = loadMedicines();
  stored.forEach((med) => {
    if (!med || !med.name || existingNames.has(med.name.toLowerCase())) return;

    const isOut = med.status === "out-of-stock";
    const tr = document.createElement("tr");
    tr.dataset.medId = med.id;
    tr.innerHTML = `
      <td><a href="medicine-details.html">${med.name}</a></td>
      <td>${med.category || "Other"}</td>
      <td>ETB ${Number(med.price) || 0}</td>
      <td>
      <span class="status ${isOut ? "inactive-status" : "active-status"}">${isOut ? "Out of stock" : "Available"}
      </span>
      </td>
      <td>
        <details>
          <summary class="small-btn">Edit</summary>
          <form class="dash-form" action="#saved-notice">
            <div class="form-row">
            <label>Medicine Name</label>
            <input type="text" value="${med.name}" required>
            </div>
            <div class="form-row">
            <label>Price (ETB)</label>
            <input type="number" value="${Number(med.price) || 0}" min="0" required>
            </div>
            <div class="form-row">
            <label>Availability</label>
            <select>
            <option value="available" ${!isOut ? "selected" : ""}>Available</option>
            <option value="out-of-stock" ${isOut ? "selected" : ""}>Out of stock</option>
            </select>
            </div>
            <div class="form-buttons">
            <button type="submit" class="btn">Save Changes</button>
            </div>
          </form>
        </details>
        <details>
          <summary class="small-btn delete-btn">Delete</summary>
          <form action="#deleted-notice">
            <p>Remove <strong>${med.name}</strong> from stock?</p>
            <button type="submit" class="small-btn delete-btn">Confirm Delete</button>
          </form>
        </details>
      </td>
    `;
    firstTbody.prepend(tr);
  });
}

applySavedChanges();
appendStoredMedicines();
document.querySelectorAll("table tbody tr").forEach(wireRowActions);