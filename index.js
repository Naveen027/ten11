 
 window.addEventListener("load", () => {
    const intro = document.getElementById("intro");
    const sound = document.getElementById("splitSound");

    setTimeout(() => {
      sound.volume = 0.35;
      sound.play();
      intro.classList.add("split");
    }, 2000);

    setTimeout(() => {
      intro.remove();
    }, 1300);
  });

const images = {
    signature: "images/s1.jpeg",
    classic: "images/s2.webp",
    house: "images/s3.avif",
    beer: "images/s4.avif"
};

function changeCategory(type) {
    document.getElementById("menuImg").style.opacity = 0;
    setTimeout(() => {
        document.getElementById("menuImg").src = images[type];
        document.getElementById("menuImg").style.opacity = 1;
    }, 300);

    document.querySelectorAll(".menu-tabs button")
        .forEach(btn => btn.classList.remove("active"));
    event.target.classList.add("active");
}

function filterDrink(type) {
    document.querySelectorAll(".menu-filters button")
        .forEach(btn => btn.classList.remove("active"));
    event.target.classList.add("active");

    document.querySelectorAll(".drink-card").forEach(card => {
        card.style.display =
            type === "all" || card.classList.contains(type)
                ? "block"
                : "none";
    });
}



let guestCount = 2;

const bookings = {
    "2026-02-14": ["8:00 PM", "8:30 PM", "9:00 PM"],
    "2026-02-15": ["7:30 PM"]
};

function changeGuests(val) {
    guestCount = Math.max(1, guestCount + val);
    document.getElementById("guests").innerText = guestCount;
}

function checkAvailability() {
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const result = document.getElementById("result");

    if (!date) {
        result.innerHTML = `<p>Please select a date</p>`;
        return;
    }

    const booked = bookings[date]?.includes(time);

    if (!booked) {
        showConfirm(date, time);
    } else {
        suggestAlternatives(date);
    }
}

function showConfirm(date, time) {
    result.innerHTML = `
    <p class="success">
      Table available ✨
    </p>
    <a class="whatsapp-btn" 
       href="${generateWhatsApp(date, time)}" 
       target="_blank">
       Book via WhatsApp 🍸
    </a>
  `;
}

function suggestAlternatives(date) {
    const times = ["7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM"];
    const available = times.filter(t => !bookings[date]?.includes(t));

    let buttons = available.map(t =>
        `<button onclick="showConfirm('${date}','${t}')">${t}</button>`
    ).join("");

    result.innerHTML = `
    <p class="warning">
      Selected time is fully booked 🪩
    </p>
    <p>Available times:</p>
    <div class="alt-times">${buttons}</div>
    <p class="waitlist">
      Or join priority waitlist via WhatsApp
    </p>
    <a class="whatsapp-btn" 
       href="${generateWhatsApp(date, 'Any Available Slot')}" 
       target="_blank">
       Join Waitlist
    </a>
  `;
}

function generateWhatsApp(date, time) {
    const phone = "919019040426";
    const msg = `
Hello Ten 11 Kitchen & Night 🍸
I’d like to book a table.

📅 Date: ${date}
⏰ Time: ${time}
👥 Guests: ${guestCount}

Please confirm availability.
  `;
    return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
}

// Initialize AOS
AOS.init({
    duration: 1000, // Animation speed in ms
    once: false,    // Whether animation should happen only once - while scrolling down
    mirror: true,   // Whether elements should animate out while scrolling past them
});

// Select elements


