(function ($) {
    "use strict";

    var projects = {
        atlas: {
            title: "Atlas Finance",
            category: "Produto digital",
            description: "Uma experiência financeira que transforma dados complexos em decisões simples. O projeto prioriza leitura rápida, hierarquia clara e uma navegação segura em qualquer tela.Uma experiência financeira que transforma dados complexos em decisões simples. O projeto prioriza leitura rápida, hierarquia clara e uma navegação segura em qualquer tela.Uma experiência financeira que transforma dados complexos em decisões simples. O projeto prioriza leitura rápida, hierarquia clara e uma navegação segura em qualquer tela.Uma experiência financeira que transforma dados complexos em decisões simples. O projeto prioriza leitura rápida, hierarquia clara e uma navegação segura em qualquer tela.Uma experiência financeira que transforma dados complexos em decisões simples. O projeto prioriza leitura rápida, hierarquia clara e uma navegação segura em qualquer tela.Uma experiência financeira que transforma dados complexos em decisões simples. O projeto prioriza leitura rápida, hierarquia clara e uma navegação segura em qualquer tela.",
            stack: ["HTML", "LESS", "JavaScript", "Chart.js"],
            image: "assets/images/project-atlas-finance.png",
            imageAlt: "Painel financeiro do projeto Atlas Finance",
            link: "https://github.com/pelaquin"
        },
        casa: {
            title: "Casa Nativa",
            category: "E-commerce",
            description: "Uma loja digital de mobiliário com navegação editorial e foco na textura dos produtos. A interface combina descoberta, conteúdo e uma jornada de compra direta.",
            stack: ["HTML", "LESS", "jQuery", "Commerce"],
            image: "assets/images/project-casa-nativa.png",
            imageAlt: "Loja de móveis do projeto Casa Nativa",
            link: "https://github.com/pelaquin"
        },
        pulse: {
            title: "Pulse Analytics",
            category: "Dashboard",
            description: "Um painel de analytics em tempo real desenhado para tornar tendências, canais e indicadores fáceis de comparar sem sobrecarregar quem precisa agir rápido.",
            stack: ["HTML", "LESS", "JavaScript", "API REST"],
            image: "assets/images/project-pulse-analytics.png",
            imageAlt: "Dashboard do projeto Pulse Analytics",
            link: "https://github.com/pelaquin"
        }
    };

    var $html = $("html");
    var $body = $("body");
    var $modal = $("#project-modal");
    var $menu = $("#main-nav");
    var $menuButton = $(".menu-toggle");
    var lastFocusedElement = null;

    $html.addClass("js-ready");

    function setCurrentYear() {
        $("#current-year").text(new Date().getFullYear());
    }

    function setupSmoothNavigation() {
        $("a[href^='#']").on("click", function (event) {
            var targetSelector = $(this).attr("href");
            var $target = $(targetSelector);

            if (targetSelector.length > 1 && $target.length) {
                event.preventDefault();
                closeMenu();
                $target[0].scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    }

    function setupRevealAnimations() {
        var elements = document.querySelectorAll(".reveal");

        if (!("IntersectionObserver" in window)) {
            $(elements).addClass("is-visible");
            return;
        }

        var observer = new IntersectionObserver(function (entries, revealObserver) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.14,
            rootMargin: "0px 0px -40px"
        });

        elements.forEach(function (element) {
            observer.observe(element);
        });
    }

    function setupActiveNavigation() {
        var sections = document.querySelectorAll("main section[id]");

        if (!("IntersectionObserver" in window)) {
            return;
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    $(".main-nav__link").removeClass("is-active")
                        .filter("[href='#" + entry.target.id + "']")
                        .addClass("is-active");
                }
            });
        }, {
            rootMargin: "-35% 0px -55%",
            threshold: 0
        });

        sections.forEach(function (section) {
            observer.observe(section);
        });
    }

    function openMenu() {
        $menu.addClass("is-open");
        $menuButton.attr("aria-expanded", "true");
        $body.addClass("menu-open");
    }

    function closeMenu() {
        $menu.removeClass("is-open");
        $menuButton.attr("aria-expanded", "false");
        $body.removeClass("menu-open");
    }

    function setupMobileMenu() {
        $menuButton.on("click", function () {
            if ($menu.hasClass("is-open")) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        $(window).on("resize", function () {
            if (window.innerWidth > 820) {
                closeMenu();
            }
        });
    }

    function fillProjectModal(project) {
        $("#modal-title").text(project.title);
        $("#modal-category").text(project.category);
        $("#modal-description").text(project.description);
        $("#modal-image").attr({ src: project.image, alt: project.imageAlt });
        $("#modal-link").attr("href", project.link);

        var stackItems = project.stack.map(function (item) {
            return $("<li>").text(item);
        });

        $("#modal-stack").empty().append(stackItems);
    }

    function openProjectModal(projectKey, trigger) {
        var project = projects[projectKey];

        if (!project) {
            return;
        }

        lastFocusedElement = trigger;
        fillProjectModal(project);
        $modal.attr("aria-hidden", "false").addClass("is-open");
        $body.addClass("modal-open");

        window.setTimeout(function () {
            $modal.find(".project-modal__close").trigger("focus");
        }, 80);
    }

    function closeProjectModal() {
        if (!$modal.hasClass("is-open")) {
            return;
        }

        $modal.attr("aria-hidden", "true").removeClass("is-open");
        $body.removeClass("modal-open");

        if (lastFocusedElement) {
            lastFocusedElement.focus();
        }
    }

    function trapModalFocus(event) {
        if (event.key !== "Tab" || !$modal.hasClass("is-open")) {
            return;
        }

        var $focusable = $modal.find("a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])").filter(":visible");
        var first = $focusable[0];
        var last = $focusable[$focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }

    function setupProjectModal() {
        $(".project-card").on("click", function () {
            openProjectModal($(this).data("project"), this);
        });

        $("[data-close-modal]").on("click", closeProjectModal);

        $(document).on("keydown", function (event) {
            if (event.key === "Escape") {
                closeProjectModal();
                closeMenu();
            }

            trapModalFocus(event);
        });
    }

    function setupBeyondPreview() {
        var $preview = $(".beyond__preview");
        var $caption = $preview.find("figcaption");

        $(".work-link").on("mouseenter focus", function () {
            var label = $(this).data("preview");

            $preview.addClass("is-changing");
            window.setTimeout(function () {
                $caption.text(label);
                $preview.removeClass("is-changing");
            }, 160);
        });
    }

    $(function () {
        setCurrentYear();
        setupSmoothNavigation();
        setupRevealAnimations();
        setupActiveNavigation();
        setupMobileMenu();
        setupProjectModal();
        setupBeyondPreview();
    });
}(jQuery));
