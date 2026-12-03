(function () {
      var $ = function (i) { return document.getElementById(i) };
      var ids = ['home', 'beaches', 'sights', 'food', 'gallery', 'when', 'travel', 'enquiry'];
      function route() {
        var h = (location.hash || '#home').slice(1); if (ids.indexOf(h) < 0) h = 'home';
        ids.forEach(function (i) { document.getElementById(i).classList.toggle('on', i === h) });
        document.body.classList.toggle('is-home', h === 'home');
        var links = document.querySelectorAll('nav a');
        for (var k = 0; k < links.length; k++)links[k].classList.toggle('cur', links[k].getAttribute('href') === '#' + h);
        window.scrollTo(0, 0);
      }
      window.addEventListener('hashchange', route); route();

      $('f-make').onclick = function () {
        var n = $('f-name').value.trim(), ph = $('f-phone').value.trim(), em = $('f-email').value.trim(), d = $('f-date').value, ng = $('f-nights').value, p = $('f-ppl').value, pl = $('f-places').value.trim(), fr = $('f-from').value.trim(), b = $('f-budget').value.trim();
        var t = 'Hello, I would like to enquire about a trip to Kanthi (Contai), Purba Medinipur.\n\n';
        if (n) t += 'Name: ' + n + '\n';
        if (ph) t += 'Phone: ' + ph + '\n';
        if (em) t += 'Email: ' + em + '\n';
        if (d) t += 'Arrival date: ' + d + '\n';
        t += 'Nights: ' + ng + '\nPeople: ' + p + '\n';
        if (pl) t += 'Places to visit: ' + pl + '\n';
        if (fr) t += 'Pickup from: ' + fr + '\n';
        if (b) t += 'Budget: ' + b + '\n';
        t += '\nPlease share availability, the total price and what it includes. Thank you.';
        $('f-out').value = t; $('f-out').hidden = false; $('f-copy').hidden = false;
      };
      $('f-copy').onclick = function () {
        var o = $('f-out'); o.select();
        try { navigator.clipboard.writeText(o.value); } catch (e) { try { document.execCommand('copy'); } catch (e2) { } }
        $('f-copy').textContent = 'Copied'; setTimeout(function () { $('f-copy').textContent = 'Copy message'; }, 1500);
      };
    })();