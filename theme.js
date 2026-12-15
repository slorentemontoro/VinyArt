const themeToggle = document.querySelector("#theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const siteMenu = document.querySelector("#site-menu");
const menuBackdrop = document.querySelector(".menu-backdrop");
const savedThemeKey = "vinyart-theme";

let savedTheme = null;

try {
	savedTheme = localStorage.getItem(savedThemeKey);
} catch (error) {
	console.error("No se pudo recuperar el tema guardado.", error);
}

if (savedTheme === "dark") {
	document.documentElement.dataset.theme = "dark";
	themeToggle.checked = true;
}

themeToggle.addEventListener("change", () => {
	const theme = themeToggle.checked ? "dark" : "light";
	document.documentElement.dataset.theme = theme;

	try {
		localStorage.setItem(savedThemeKey, theme);
	} catch (error) {
		console.error("No se pudo guardar la preferencia de tema.", error);
	}
});

function closeMenu(returnFocus) {
	document.body.classList.remove("menu-open");
	menuToggle.setAttribute("aria-expanded", "false");
	menuToggle.setAttribute("aria-label", "Abrir menú de navegación");
	siteMenu.setAttribute("aria-hidden", "true");
	siteMenu.inert = true;
	menuBackdrop.hidden = true;

	if (returnFocus) {
		menuToggle.focus();
	}
}

menuToggle.setAttribute("aria-label", "Abrir menú de navegación");
menuToggle.addEventListener("click", () => {
	if (menuToggle.getAttribute("aria-expanded") === "true") {
		closeMenu(true);
		return;
	}

	document.body.classList.add("menu-open");
	menuToggle.setAttribute("aria-expanded", "true");
	menuToggle.setAttribute("aria-label", "Cerrar menú de navegación");
	siteMenu.setAttribute("aria-hidden", "false");
	siteMenu.inert = false;
	menuBackdrop.hidden = false;
	siteMenu.querySelector("nav a").focus();
});

menuBackdrop.addEventListener("click", () => closeMenu(true));
siteMenu.querySelectorAll("a").forEach((link) => {
	link.addEventListener("click", () => closeMenu(false));
});

document.addEventListener("keydown", (event) => {
	if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
		closeMenu(true);
	}
});
