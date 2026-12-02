// ==UserScript==
// @name         Mouse5 Next Page
// @namespace    http://tampermonkey.net/
// @version      1.3
// @match        *://*/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const words = [
        { name: "page", separator: "/" },
        { name: "bolum", separator: "-" },
        { name: "episode", separator: "-" },
        { name: "chapter", separator: "-" },
        { name: "part", separator: "-" },
        { name: "cilt", separator: "-" }
    ];

    function nextPage() {

        const url = location.href;

        for (const word of words) {

            const regex = new RegExp(
                `${word.name}\\${word.separator}(\\d+)`,
                "i"
            );

            const match = url.match(regex);

            if (!match)
                continue;

            const newUrl = url.replace(
                regex,
                `${word.name}${word.separator}${Number(match[1]) + 1}`
            );

            if (newUrl !== url) {
                location.href = newUrl;
                return true;
            }
        }

        return false;
    }

    window.addEventListener("mouseup", function (e) {

        if (e.button !== 4)
            return;

        if (nextPage()) {
            e.preventDefault();
            e.stopPropagation();
        }

    }, true);

})();
