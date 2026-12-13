/*
  beer-loader.js - "pouring a beer" page loader for Hospoda a pivotéka Vršava.
  Usage: <script src="beer-loader.js"></script> right after <body>.
  The page must define CSS variables --paper --ink --beer --beer-dark --beer-light --foam --mint --grain
  and load the Amatic SC font. Built from index.html.
*/
(() => {
  const style = document.createElement('style');
  style.textContent = "  /* ---------- loader ---------- */\n  .bl{position:fixed;inset:0;z-index:1000;pointer-events:auto;touch-action:none;overscroll-behavior:none;font-family:'Amatic SC','Comic Sans MS',cursive;font-weight:700;color:var(--ink)}\n  .bl-panel,.bl-stage{\n    position:absolute;left:-10vw;right:-10vw;top:0;height:125vh;\n    border-radius:0 0 50% 50% / 0 0 22vh 22vh;\n    will-change:transform;\n    transition:transform 1s cubic-bezier(.7,0,.2,1);\n  }\n  .bl-panel--mint{background:var(--mint)}\n  .bl-panel--amber{background:var(--beer)}\n  .bl-stage{\n    background-color:var(--paper);background-image:var(--grain);\n    display:flex;flex-direction:column;align-items:center;justify-content:center;\n    padding-bottom:25vh; /* offsets the 125vh height */\n  }\n  .bl.is-leaving .bl-stage{transform:translateY(-130%)}\n  .bl.is-leaving .bl-panel--amber{transform:translateY(-130%);transition-delay:.13s}\n  .bl.is-leaving .bl-panel--mint{transform:translateY(-130%);transition-delay:.26s}\n\n  .bl-art{width:auto;height:min(64vh, 118vw);display:block;overflow:visible}\n\n  .bl-caption{\n    margin-top:1.2vh;text-align:center;line-height:1;\n    min-height:4.6em;\n  }\n  .bl-status{\n    display:inline-block;\n    font-size:clamp(28px, 4.4vh, 46px);\n    letter-spacing:.02em;\n    filter:url(#boilText);\n  }\n  .bl.is-lite .bl-status{filter:none}\n  .bl-status.pop{animation:pop .35s cubic-bezier(.3,1.6,.5,1)}\n  .bl-status.final{font-size:clamp(40px, 7vh, 72px)}\n  @keyframes pop{0%{transform:translateY(6px) rotate(-2deg);opacity:0}100%{transform:none;opacity:1}}\n  .bl-liters{\n    display:block;margin-top:.5vh;\n    font-size:clamp(20px, 2.8vh, 28px);\n    opacity:.55;\n    font-variant-numeric:tabular-nums;\n  }\n\n  @media (prefers-reduced-motion: reduce){\n    .bl-panel,.bl-stage{transition:opacity .4s linear}\n    .bl.is-leaving .bl-stage,.bl.is-leaving .bl-panel{transform:none;opacity:0}\n    .bl-status{filter:none}\n  }\n\n  html.bl-lock,html.bl-lock body{overflow:hidden!important;overscroll-behavior:none}\n";
  document.head.appendChild(style);
  document.documentElement.classList.add('bl-lock');
  document.body.classList.add('is-loading');
  document.body.insertAdjacentHTML('afterbegin', "<div class=\"bl\" id=\"beerLoader\" role=\"progressbar\" aria-label=\"Načítání stránky\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"0\">\n  <div class=\"bl-panel bl-panel--mint\"></div>\n  <div class=\"bl-panel bl-panel--amber\"></div>\n  <div class=\"bl-stage\">\n\n    <svg class=\"bl-art\" viewBox=\"0 -175 420 655\" aria-hidden=\"true\">\n      <defs>\n        <!-- line \"boil\": three wobble variants, swapped ~8 times per second -->\n        <filter id=\"b0\" x=\"-10%\" y=\"-10%\" width=\"120%\" height=\"120%\">\n          <feTurbulence type=\"fractalNoise\" baseFrequency=\".021\" numOctaves=\"2\" seed=\"3\"/>\n          <feDisplacementMap in=\"SourceGraphic\" scale=\"6\" xChannelSelector=\"R\" yChannelSelector=\"G\"/>\n        </filter>\n        <filter id=\"b1\" x=\"-10%\" y=\"-10%\" width=\"120%\" height=\"120%\">\n          <feTurbulence type=\"fractalNoise\" baseFrequency=\".021\" numOctaves=\"2\" seed=\"11\"/>\n          <feDisplacementMap in=\"SourceGraphic\" scale=\"6\" xChannelSelector=\"R\" yChannelSelector=\"G\"/>\n        </filter>\n        <filter id=\"b2\" x=\"-10%\" y=\"-10%\" width=\"120%\" height=\"120%\">\n          <feTurbulence type=\"fractalNoise\" baseFrequency=\".021\" numOctaves=\"2\" seed=\"27\"/>\n          <feDisplacementMap in=\"SourceGraphic\" scale=\"6\" xChannelSelector=\"R\" yChannelSelector=\"G\"/>\n        </filter>\n        <filter id=\"boilText\" x=\"-5%\" y=\"-20%\" width=\"110%\" height=\"140%\">\n          <feTurbulence type=\"fractalNoise\" baseFrequency=\".05\" numOctaves=\"1\" seed=\"5\"/>\n          <feDisplacementMap in=\"SourceGraphic\" scale=\"2.5\" xChannelSelector=\"R\" yChannelSelector=\"G\"/>\n        </filter>\n        <!-- dry brush: breaks up the ink edges -->\n        <filter id=\"dry\" x=\"-5%\" y=\"-5%\" width=\"110%\" height=\"110%\">\n          <feTurbulence type=\"fractalNoise\" baseFrequency=\".22 .028\" numOctaves=\"2\" seed=\"8\" result=\"t\"/>\n          <feColorMatrix in=\"t\" type=\"matrix\" values=\"0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 12 -4.05\" result=\"m\"/>\n          <feComposite in=\"SourceGraphic\" in2=\"m\" operator=\"in\"/>\n        </filter>\n\n        <!-- dry brush for phones: a ready-made streak mask instead of the noise filter -->\n        <pattern id=\"blDryP\" patternUnits=\"userSpaceOnUse\" width=\"256\" height=\"256\"><image href=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEACAAAAAB5Gfe6AAA1l0lEQVR42rVdd2AVxdb/cYEACRASIIQaCL3X0FSK9I6AihVFUEGfovLs+rCggAVFHoooiiDNgkiVIghIk94h9BISagiEJLTz/bFt+u4N75s/cjezu7N7z505c+rvgOyGv0lqbt/rbldvEBFw53+JCBhCyvYbpo0iAoCGIJofz42JIaMH8B2Ac1SKiNpNALCXNA1jrM+OqyMAInoXRJedk5+7Y60EABBolTUwaVsITlsHucXbn+T2NLY+nuoDACgFZUvHiTbW0TFsR7ff3BOXACBl8Q724irOwTkgGkC5OwBEQteuWh8F7/w3ACADZ45tds797V61yDkoDJ/mEWCx4myM/VnH7XnE+njYIk1B9aA3sSPJOrqArUAzAEAWgPUzsoC0fanpzMVfOwebgDwAomoCSNG+cIT1UQJ97fefus59843uVSudgzoWKf4MQIBl8snS9tPQx+1KwA3mgvzqQYtiszvuLub7YfF7mcDZrJtHmYvbOgdbgMvoNS8nv2Y6Wi3WmTfVrVfEnPnTnHPesDYpqiH/CADAXH8CvKg4+U6OfcD+0tuZ4yLqQavgAACgKWAfAdgJYNneEsD5YkWOq+7aC5zF71+cRDywwOuezl9VxvpIgvVujfD3jJPyWPaa7eaQ4ow/AT7Ab9LJwecVd5xljsuqB21gfz4O4IjTuf+qPR3SE+IPqwY+BVwHlm473gVY7vYu/5q7KE8F67M9dgDJQCvgln6BtwIwGgAS/QlQAM8o30lsPW4pvqm6xT0NwP15jq93J0jc7seYywYx7G0vkLahNzvIjr+4Me8vx/C5/wKIMr1BDQATsQ7oFYAHqBjPablreAQ8mpXRffV4AHjY2hGcmfMXUPR+ACgfuW4+c/Gk/tZnFIDxAP7qyQ6Vxo98f3HnaI61squoWCTirK9fGMARfGQtRj8CRCjOXkS6PKvWYwiuA8BM7ajLewIo0Z3ru7IIaPMKAERf3c2dmWF9VAYwAcBq1Wp2mjc7DlhMrwKAy3ZXMfxsH70AAB9ay/XlOShkmCWuRDBKIS18QVulvp+eIcJPllSiFS92EtFbOcQ+oBqIphM9D3xaD3jW7n3LG2cq+53dkT4UhKKbggD1BIDv7a5eIE+oAogmWQdYoxeEoDx02je0xfsnzfoYnUiEp4iIqA2Z2gXiCFAaW+1XG2F3zyKaByKit72XBgAaim7uKDMwkxv1JEOAKCIaDuBxu+vbtlT3C4YA6/tZB+UoEAEaMd021X+mC17fAevjIRDhLgrUWAIADYmIqD6GWt0n2hB1h3A1AFAGprmduzCOG3I5c/V9RDQSwB12V9ZCeoF9cvsC1oFhAjCiMMYwC2OVw5di3K6c69bnVgDIRi7aVgBAO2dTfmElsJQ9X2qYK17cc9HprH1fHm4QVgwZZrO7q4640gVtWDl+mS3H3BFIFEY7pjvLkWm9dohc5gOUQ65bgsOzfgaQw56ZNbaawwwj555zet/jn7XNOehaFi0AJFjS4a92bwtZjld8/wlKArCtkfWRynSl2HS+EQ/grtwTIK/I2N3W2hq2MQDMXeP0VuOftc85eKm7u9XXBd6xe0van/mAfLttfe4BQZ06Sc94O4eGAPZD2e0q5ThD0L65J8AlFAWAJ8ZbGxcvZbk/2BJXhEZxtWhyd99EACgPoCOwQ3jKJwANB4ChQH/+1NG5/3bliyyTpkxEdxDRJvv4jeds9jLOtP+ZmKB1+C88523BnTFfumE7EQiva4Ys4x1uYcaF/OhaAIgypa+4qWcs/qDzREQ0hkLGX2vjeuCwfbx+sq0BNsNttRRU8v5pg7ekC+oBxYECmtuZ+dAwiKYvWxYiVl/ARFurnA4zAa7/6ukay6/YfYnAS7dBgNNIBJq4cuXWf6uVmNKa22sGflABDYmiLnrq9jYfAmCmZxUCXnV1449z991zLAKUBeZ5P6JqrBaI1n3R5oGfVgRI0s2Mq367gNNOWEvJaqOtj/PBv3F57/AwgC8A4PQdRVyq5hTU/cxPNDdouMFaLFBV1X+BezEzAQoyGwurhejaZeH/hy0rl7N9fQYA2Q2z3YW8UhygrqULxOCjfJpHNHbtjn6tOFBC1b8bwJ0BCaDUIrfpr58rE6A888KWeaH8CXeBr74o3NAdaIOPccVvZgKzvcNKwG+llTNAabJb6uy3AQjAzMPl7u1b9deLRqVajzo2POT1uPBmV8DaJBoiewANMAv7/Sf4266kiMbAT58oecA1uXcBZgFVugYkgGcNdg3NA7Bnvvb6P8SOKa5d2tu+0pfCkXP3T5a4H8pjs2ASkFsGfnMNJW8Obg6sfkAlciInVertPu4a8AsCEqAEz8QsJn5w/FHd9VfkrmiJHx5wpVycX6z2RSz2IcBveNjjN483B04oLsoEaJHc/bwlathtvpkAjNLnmQIz/1iN4K20t1CBbzjO1wAR4AzAALrFVkTErSv68Y5aPpRMvOzOmsbqK48AkYv8Xm+PmQAHJXu8sw9kBvz+bZxVFNEHwERHmv8HAJqhMoCunMoxcVgDNDe8VPocx8j71U2IRvtB3KXrgNLL/d7vspkA6zw2WqE5pyznDUiApzqw2vYmZw8ZZElBrawl8gJjaH89EvcZxntwum3vV73Ct8hg/jtcE1UvbDCarg+ggJkAiz1BpfJ9eMxRouK1TjGp9XflKMuTg+8tYzcANMED1nxYyrOuZwzjLdpk8EgBC/kFXAnLVPJwjLNl70C0ggATLVMrvgeyPCrXuBeTAWy23pxrnj5jsJOctUn2jdtTsTEawWiwDd4Ke+41jglgE7o2UPOlKQAOIVZBgDE2Ux0CT44D6pZDHtgO2Dbc9effdw/rGxj3GZc3uxu4tlUJwJfiFKz2O1GwwjEMqa8mwCYAl1BcQYDDzBYQgsBp5snXf+8d1t/DnviJ/WecJEA+rF7IAPC6uBSZY2cPZ509N2zdYo8k+15Hd5kAJa0zQCRKh4J6z+G5OEUvCEMA1mTJihvYuOvPe7m7kgYa5OrHRVbKiXJW68lM9b9t+19EkkKSKaZeMHUAVEZlHwLkYTUITmNhZ5lnouDE5FWswRNrnuDu+uFbAIirE2iJs97kja4F0WnzsN4yn3xao5twYxPloiRnArZEYYVxC1ctAxOIUMLpvM+2OgHAy0RLmOtbMmO0G6n2OVBHx+Fjv0NVjXPCz3vhGNZYQ1cD6nuPdXRQcDLQl4tUVrpe7n+NVc9uu4nulAgAhgD/EL3DXP82M0Ys+jDPWu0ddxYIMCAcAhw3EwCU2ElpjlSNWxNAFfe/cSqb4PM7Mdoxvyo33Ca8J/ltztjwq+frzvOX6EivqnRCMHNZ3f4RTIZiG3T4WmDd5N+cgHu/ShnqtQMtAfwlCsAsM2G98nlVVIoE0JDZEyxtrZT7op3Zi50N8RutwMa0Lswu70qAGhPqdrnrUe6/OKU2uNvjtmxkRQVoIiNma967y1Xpd3N88HU5O9ObhjgtiDECjqDsxj3tAFBRfeMxpZJs3ucAJLuxOW1ck1AnzxgFAPdA6bPn2yMJ7H9Psi/0ivKGa/5Kqeu08qTeP5SWwqqMhy+sjR6OQ+wWgHs6OX1P81+6cJDNqzoXIfEV3vTU9ofCEnSVUYOLWYlXtoe0lZ1KsnWHZ5S3nIP8Lp89ZvT1KFpd7dnmRDnuLlDP11fPtY+9E/+x/VPdvAe9rHylRQBwROOtilY+c45zUJ708aU+BBg/DkZP2SWqAAAL1OcTNPfNu887PuXQxH3Q70B8GG8q/Owgoh3W4bOM0JNbApj3dGAnTTCM8Jym/+ROqWsFWNmgd+4JEAJQbzQv5j/EuaGlZo4NaOjjGBxisp5o+svKAnN1znPUMveKdAhwfF6uq6EnAKwPJJirBQ19M1vSaoVhauSsJsH9tZmGXaAod2Kzv4KkbA/Ax1/3P2rP+DpwoHbNRkkEcGSS2n5C1G231mH8xucToPCsMi2f4MIL1gqK/vgQXC9FW4U4qJLvck+AttrQUnmWPn3cJA4C6JerVygnWhyZJdBT8qEqW+3cE+AuZ7IZHcxvTALgxnwqf3HLRaXUTODnRhZluCxSbxd2r5hIU9+NSsxFy9hqb0MzTVdF23r3N3z3Nf3ueq+qd5ZuuxXkgHa7rf93ZCoJ0EC4+y8k0u21OCa0U/OC1t/YoCPiO2WgakACIMn6v+8ZJQFwp/L1rHY+NwQY6hO76hIAgQlwVPdFdf1RYngqESFDTQAYCHAhNwTY7idMAqfDJICy94ZmhE8AvKQigHBdRAACKNsGopzAsXPq812IUm6bAKsMovAhZaww37pqufRaM6v/0E/eu993t1gE7L1toeM7g7SeKG6DCsPBQOg0gm/g47v3sRZ0D/L616Fyi/PtNdcvEh4BnpW7flSGWhLRHYolEOf9k34hPHWQiIi2+szucgDRVoDPRpDs23TRGQWrFKOk6LXBHEjh8lq592+FxsakoJ1dnYu5WdJPXLJjoIcqHXZe+9KU83mpvmhHSlUnB4UcOVs2K6plza84s/PfYX31A45CVDbVcFVfW7q/V0hf0trE8Ls8yOCzSLAW27Vz0sr7l0SASm4UJNM+dlLnpire0orjylbojAYP8SFH62xxzEiAOE3Ioo4r7GICWz3H7GVLuD/3o6TeDpEI0A6KsAxbHXsOTwh5sd7Trx0KwyJyYfsZR8Gofco4U3orFJFqAUgyh9P0ThbvBAAp0yXDeE2JACYX5a8CRx7LZLPdygzDt//JN/mtSKsOiDlh+v4xrX6SOztCGVXKtc8Pcv8WqgAABx1v6hfKKRryD1IQ9siB9b2Al4gYKDKnNW3+suolbO518QAMEa9vJcxTxn5DkV3BNT7J1E5a3ebYEp5zQ/SDEaAhVGEnsDM6rJj/4nVUQYxQxznsP9nYyZDcsMVzm8vthazFgstR2QaYTubjNrIV7KnOMgGcfeG/SjOTmHndgTFNtoUqCZwRClmTjudcXLx+pf12ysjrzTfhZQHlrg1zj9YA2KB5f4cAd6hEpGY6c0MPo1ds5ErdO3GpJvZ8/FXpu5l1+9a3DyBnWmVJOA8OAZrq4tLXsgHqKveibCL/6pQq0X4OgCL95FCb1F5hxqNL7j8dtVm2vfU8s9yrg/O6h1Rf0XXIDbQcbPvDIP1JpY1tI4CI/vLVNbQGtqf9H3WvGI+s4RBjpuZhiOL5EM47BOjeSPcI65u3/j5303A9799VZZsO0t48IoiRWdCKCiqZAFLXxQKobduVa/KmxBCA1yubH/Ts5NteklU0O15p7R2l/AetKTrbh4OLYHB/67SyAFrZ+Rpl2EQLiwAtfB7U78xtE6Dn/4OXQdaqhNBLd1PLEw+gvc1aojlRd2eICxr5W49bA2MIA/SIPwC47Kn/XYvwOd/AyXqJLgygly0N8BL05hCSpngrfppimGk+cZJqv9tFk3sVZl/jWb87HlD7iiCE/wAANnUDSmQCyGuHRfBa8s4Qgz6Uyuu6Ge/wvFZpIWLj088xxz+boGsECV6cenP87ph5jHv2ehMBLrcuiRIHmbAqnu0cCg3U2vtmjVBmYfBtmSggxHq58TDkdDJtMgTgpDUK1U9llbto9A3bXDSxdleU3MCghVXirkoL9eX03zsA4GqGKI89q3PQcaa6eMANB1vCh9jxraWAPCYQ9pggrkOKYfpFmn2yDaeKpRsnxLZG2a2HdBLmtVB77x/HKLTwkB0E/R3Q4l6ACYS7Yoo6ywewuQQV/PcvdyPP4sfsaCTAZFvfkG2hrBrd+l1b4G2G2vhUtmZZCn10SMFKN6R6oXhrRwDolK51l1aCGnoBbNIxNCB1dku+PoqzI1f2yY9dFyhUzQlUuFQL7TEdwKs81xxpidOcOvwf4G3gypEsJs6wFoC3mwLAHlXAWlNZQL+KMMPe1m7it8m2PnEUF4QZC58cwxEFkC7ppvgcANAiJIif703Ej9cLubPEsgu2HO5EhsT6/JhAtCm3WB1jcuQwvyjuBXwzmrWmFwXn/o+ogzJ7VpeQnKyxo6wTnBEX9RKj9TZWfN/Divhkz36rgzDjF2+H7Ew0gj9IXzAp+R3VdvikYBXzwkFKheT5lfcuJ5ClcpRIeDFuZZVCfwoJVmD5t+FRVB4uEitEjjxqJoA5zKS3Yr1NrCJx5ZV6k1gTN86pxk0VPBsk23wvjiRu3k5/3UzMz4WeP1JeyELDJPjlxUOfNzdXyxGrw4gl5jpubbSubGB1pJ+bq6DkDUtApq+D7JvX0YP5dyM9TLSRvSDL+NBPDa61kupzZ8iCHXM7fnaOQ9r46ZVABV+Gng0Ao3gpJtKXCZYZyYksdTBRkAXNoYg3DOfOGhRHVnvc5G8Vnmueayq1M2irzC/zQogUskLOBFYzFa2P7kQMtzkO8yPANH92LFvBgrVqcqjZkX2mmEBR67T8fD+orYlaXaoot5N8YilRPAE+A4cHElj7D+gjXas3kKRyWkaUcVJfx3gAODKA39J2+qnrMRw2RsgyBIUkcAFWTQkFJMAv8iaVeUSA+gWLXCuZ02Nu6dxrYyBbfBMAJuX625XLYEc8ZwSwEAAAOrYJgCDR4Hz+IMBAtvNBMP5sXWvLXo8wSoZegq5RTINc8dJX0lOLCVDY06xnLPRTDzgM3BUBCNA+3c/o9I/CUGQTYLX1fhsenJa5K8gk0iD04tMrOkFojxfXnSp4tLm2w3NicKnqt7BGRQBm+fXM8QtC3qfIarLlrRXbHMTURo8jEMxg4FZJ2CsvmwPu7/Nkwgge33GbggAdmRiuu/IX83mVU/qfcqObW3lgk3mQcz4GcqlVF7hjHk8tiZNxcV/cz0L5zV8e48kwxxQEeGYgo9iWrOTzKpcStazmkh5kQ9hcpkos2qfFO669ayx3z+PgX/blFc+x7L/v9W+f7s25iwoC9LyDESiq+KaitLI3txPiGmoJrbdl+3wJsA16+DxT+5NlmZUcFeJxdiePmsHd8XYm69e8aWaC/VDQL72vaENYiYs/ioLqQCEOYa0XvDFGUCE3Qo+kYG57eICbX8S05HQgP4P+fKw2zxRR0EiAsk3MUBYAEJ9o78dLRHvNE/X5rf6k5+ycvsPfUqxuZwSL0jneN7pO9BBed6FsLXq15eMrEWMkwKAAb1Q+2n7uVgn0sxWvOScs14jO/6xXQIIwm+y8lzwbghNb9oRtgyVu46qdyZSxcAIAMpgNan9LPuf2njJGAjwcgAAVrsmhPnY2yN38lc0iNKnA76+HLk5rMgB0/9gTWHI4ibK889NHMXFkPT2EXSD7Ak4yfPykEMDWv0qAICkyladAuRStwY9F7LsIYLAX6cW5839P1XoPlwnRaq4cU9H+wmW5VLQ4W4d9x80Av7Adh1ozyTGCOeeeJjIBnpe+zpWjBmSzGIXykchJs6WBmqgOCzj/QdWPra+PcHCVEEBaQrBOVeFE47ylAOBde6H8DeDYbhzq01ibs5e/hEwA2ab626/bA6mBE52DbmJsfBFXZLHUt17dfeIdoYi3UgTkVHUMdLaRNKMiALxls4pjwKZdB28dbz6c+Wm6+abPF5MsLwvWpQVScB0uP4yP3HlIDoz4lN9cC/lzfdjx73kFwNIYzj+Q4kjTb9grcdzGk+fOMZbJxqrcXJMy9AcArDwqI2EfuSlBHjpTYcVYCW9kn3qNBEhE5fWgL6AGOzxlKwAnKzrB/7b5duqajAI5TAxJY0VspZEAiwEgNVP2P2x/lkctY2rBLAxbmskKmui7VaO2nbVZQVol0TB2MxRtB0yOSdX5uI0zYCcA5Jf9EMe/WnhCE7u+1wcQRoU1rrFJHjCbN1zVzjH3X6klhYqWclWMA6zQuD8gAZJHAEBUaSn2MAd7ivu4iKYDwJbNAQigw8ftPUp2x97kv+JF90ttBZCvuQITtTw/z96VeIvR6PWru1kArGMjDkXv8oFhXQIcQeOXA2AKaGs1TJczbLl5l7/hLM7PEyebb9qghq0cRTE55+tzghIAAHC1oGSOb4im/dinME6X/p5GMD/DkaFWIHC4iNvGI0eeHJy/IH/n0Ry/riEPkoRGtkDJzthNUWER4NBVBf57AyYwrTcb88EADG1+FYZITr84ii+EXSAkLl7k6XiUI8AdJnBvlgDJ5fwJ8NV4z6ZyXKZ/DxYCqR8wogtn5rTE4GNf8pjkCAO9GjgAxLIbxBLOnwMA14Rv3Mv0FPY3yKyn9Q26rWFdO3Eu1cO8wSj39HTeo3gHXS88gc+cA1FTBzzNJ+2zjCZ/tGXzSL5jHnEYdJtcB6SQDV1CTnJlyzzgFU2VGW7P3emZa3Y4Nu1FOmI/g3zV7gewORmMUzoSwZrOlfVoPWHx9b+ZvMgUsSbUByGf88F4wGzGA/i3JsZl/ANAjVgAI0a7KSaVgkaw8ElsbPdTotc881MOtmyXTlGtpd9edpcFSneD/xKIhj2F2IqgGKufye8TEaGYDSpI1IFoYqAl8KKmv/AR2g3BdV+aw2HskYxCRER0RVgCdlnSHOZq5/zseyriNAVYAg/cHyj8BEJcbrprFIv2YUpgysEo24CKspH/NBenuG2GLd7MV8uWEQU68cmYAC50HdguHgFmwOm9qhmgvngjEdElhusARPc6vEm6a1uwnPgTYpSFZfplO2LtoR8TZoCDK5W0QnroDzmph8NBvgpCgCt9vRI4pd37uuoI8BJOUK6AAQAAjzAAY+4LJQgEKGof9ZdHXG+qNZbLttRzDT/Xn0v1raOe8h/fRpr1Y54ZYoIWNjEDWjtrs7DUYdQOAlHEKDyvvMqtw+fU5Xg+90Mqclt7SRm+27MrL/KteVIgMJaYro0KYhs+Cc87HMeZ5AcrfPsScKWpsaaj0aymkQ8aUFculjPndglQpjsw7JTfCCRrO6VsA6QVhdgzfEuIwrw4C0w0eAJrUZ2lQ3O7oEvhCkqAzgBq+4JfxUGyetW3Xdgviflb8AXKNLcuYlrvE/I1ryogEwBgXDc9AbKNImOCb+7WCs549xyKIbMJYKcZ3NVW84SY8AkQKf5s38OYV8Da2Gcs1BNgmNJQv9zyJVYban6pJOCjorwiewlX27oG33oAPhvLhtNPyiW0XmfF72pq57XIF6IgxO/Ug62PSz0tSNUr13wEIRA+4jfscuThcuFjIkIB9//hQIEbRB6SZ8BWAzjQgMgDevUQkAA8rUI6KsbeX1v79kRroRI/huIs193LQID5eggrTOcV0+8A9LPQZMIiwGSAphARZasIcIt9Yj8H6JzpXBgJePcKgtA+ANjJhmr+8wcwW5ABuhhK0tUwpBaW4T08sXAyqrQ+sS+hKTnwqLu7n1U7JH/ngs3Zhdm1EAA7c0ZaAhNARO3AzIBHm8iYWXuAluoZ0B03mX+PCTPgONEIpud3dynt0/zWKTBgrNntS2EG2N1VuAXdgikjjLYAUSH1EvgW3PggKgmiUjKE0hUiouM+qG3nBAIQUQOm51f3fW9pCPBYAAL0sQkQzxHgBM/RHvKub4Ux/aDUfEJQRaeclaP9XdvyFoQdzb9N6QrU+cSMW9tqHtajrwIHtZAiuWEV7v1JbZ0OKVH4QwA+iA2I8gX/uoPgIsVvpx3hg0yeURRqb6nM7qgIMeDA+6rHpLduBCCyv1pqrGgIYlDkygwIA/YhQMvD+yhqKgIIO2oAfTZhicp1SUSdLR7wprdq3wMR/SMuwnsUK3MgUZycdpLMl2wX9HU/O7GJB9i4aXFEQBF0EAYEEdFhoVo8i1I5VMkES1oEaOV1pRQOCN25swzRBJkAJjZ5ewSwk2k6EFXGhCQiolMiAdyWKROgkZIAiLbARe2uakQ0TPEGndLkvicgvzHw1v8fAew2hmgU6HcbZl1JgC3XL8sEKKEmQF8igitATdDs0dNItYmoCJCdCwLsZPAEFaczJ3F3HSe6af//NRCCjM9/o+PeFJkAJdUmsYFcgdEhmgwzVdjoLQB4SLDsVg4z7HXBRC7+Q7H/3ji8arDo8gt5tcdGQq4z/8kSVbJzZSUTtKmzLhcQsYAs1AtQkOIMKCfNgD71ia5Vc/9dJ8+AH4a8Jc8bu1pQH8A5JKbMUynQGuYNihDRNmtxXpNmQAVtAZ9grUFYir4s58zbDhz3AkWay5bL07PXQRdGuJexisVzUORZgnHpWyv8da64t6/uLFhoVoT19TPDxNBvpxStEipIV5z2hJ1a5zfIqJIJHgEeUSRb9fZEzVk70MNSlSpItsgQ8P59gg3xq0Bf/KCYgqgsTwoz1JvXxSibd/NG0wlAd1wGcMixf8/L0cy4CC4DLtIJr+s/OaG3J/AVEgmwpJ0QhbUwiBn8g5pyYVYAwFGUFwsQV/VN/bzACrVtnXIcANhYzDWOErzgvCZasxA3QWx1+LWnMeXBSE+WTRII8JmzfOalait0jRYjFYB37W+RLi6BJ1FDLD71IExVRwBgj2VR/4sRuZ3au//Ccnt5HnFebP9ZDSJHnGoppk1E+n1O3I0USRJyzMjV8cMb2rdkF8WGdvaCsQb6LlYq7d1AnAGDbTNJjjrbvXRNx3z3B+BGQk3I60zM9hZ3a5vfMaFcPOsPTtKU4wgNACBaVeEl5MzHSJyc7EV3GrBijvz5NxsmO7quKq3tlJhHlaaAvHSSAmrc4yzebVtwzlmBXxcTsFreb+Kw6RxdaB2zBH6QvVpJjU1+gUtR7A8GU2QnFyabVl9bFV5yWWtg+RLud2KZjv/11TIn3n9nBSFquGUnZ5fLypYgPqFILRMdD80qeg6TkRIBjhTkyqLprRrRSDHR5zFDZKAGdL1EPcePen7FkHVu+k1Nxrxwia3u8V16AX+NHEAeIWOz7nUPDOlTiQCnb/nsXTttY0RFI4hZpiV9vMQxcsfRq5SQviGP9JcWM7MkUvJ22Q+ed4lNM+1R0IRSz/mw7CSrjN8Yt1lolW/Epiv2J9s/Q0Xoq/rFcXrDZh74pK5KdJzFoB9lXVeiFU0E2BSUY1xo3VgEQXQEgCsHLf569c0bpz0esC6or7Kq/XvWkyL7mAzxqVeVRXprsxBa77Fq1ShsWMEZ2fKn+eYwFeckqcpBasdnWIZEyyeVsXuGF3keUgabTYQKAMzaL+oWa6rMffVM8p5Yn3xBAUz7Jote+xou7+d2x/jJqtwNjtd19MNakwPR1wDADEyxnWvLDruhniEVY5rxb0OVtaoDAVz10BuzmaV9mMXWWQCcGadK/XiZW7XFc7gY8MTpmuwdT9EZPgjhIC4Wt7fsS/tx/Lg1MbanDWbTAyU7RUFspfmyt8wuHbKF0YQBPJLmWQDbAADetvXe0dS5pl9hEqBvv+dZvflL8VrH3Hs6fGW9zTYiog8BdCWi6oAV7NoRJZ/11OHyCnt+NhaqAnwjeOe8LThOnV9FQCeyxaaToxC3d6ov5v7gpkX44IoKaj99Wvh6er2B9rKslWxLIcsBYAeyvHkfaqjEhdsN39oRnd7XFV257gZKNXAQ/9/TZkt82KlnPI+lJ1uEftYUGfFrd2+xBdNmZ9m4pFQU8PhuqJMTedXQEL7SHoaip8l6rK/uDj/ooXnFrXgV1avymWIPHlFm5B8LnwBuqGatmzwiSynPGRaKcMqxtGJDQUoqql5Ai1cHddYIUBVXsv0dPQ14ktTvoqzLkzom196U6MRirO+oIKoWk3WBh7sNbqCFonjMNHwhdQbAQcsM8At8oQHjhIllC4PLeYCBy6/kmgCTExPZtIFOaFhZJsDTMV830AYUFgwH/aNnXZsVvgEkFp1vFi8lnJrDbuTA1/4AWvMD4bO06lOrie05LW3J6S3vlAlwB2cqaR4GfZsI1UvGOj/uAODJlmuN6D5FZ3A85REWKns2Dxypcib//HqQFxyMiE7WPIpLAIC7CrRmGB5j1M5gjd3RAc3iwE51HbHZICIaDyLqrhUDmALEpToRXbPWaQzr5sGf1rhDFYNUQJBgY8sOXg1AW8vj9bpfsDRA1DQwATT/rwIR0Wno5aApREcEF4PNqDgC2OM+CdXjv3SPGYfsJNW3A4BXviYiorO+wdKJQLVcsZvPxJURb6hS/KQyq6R5WIGlQ1RlKSYf0qiErRuIQFWaSNGn9Xig5va8tDkkwReIS2Ap1wLutvqg7XWNGdMOu4W3SwoWKnvfE2EBGxlbx7CuPg1UHaU8UzkdwZOwLzFaLWO/qh0RMFb4w1g/1GIELpXXO6xb44FodWLOw5LaumE8FwhXMawFaiZAIkxYgjv9nnPTCDzs13JuKTGFutz6QOh5+SXEM7VIOukGdC1OhduHEy0uw0SeISUBROWtfxh1oFVi5UnBdmiLZ00KvCZcuuoaSjK2m97maiWnGUtwAALsUNQeX/1fZYZGfxnH+USwovIqvrYQ+4RUD9tTmFcF7BaLwHhTh1hc6f3+BDi/RKbVahkq4GPLVHXoLw56WFDcvta92gnZ5NUGe4Q11NiAJhyH3JT/4ZwXGgKcSM3+VGStrbKs7fUQw+RespTfkythLo6o3McjTvFlFdw3zWR1o/IaG6EJu1uhyZ5ls21n+hIgdBGvAWkcxnPx6pZMwRsxk84BZ0+vGeC7wcv1xh9NVZvf2YjFnxABrEYlZUmV9U01G1AxucBNegV4gLN7fAlQ/RauAdt510J3K436PLtEP39/KZBydMMPt9T7oOvGvCRnyDx4RgFeVqdK0Y6cMSgd+AfNcEIhCe5p31XN8V+TrROXm6kRdzUE6FUCALZncIHBrQ/J6O/Pdfwc2LvxspPPVOEdfra7s3yFzLDanlIginfsvukzRs3OwGEgBR1jd52GIifmVyhKY6XiZUjRGJdrY0raGgQJ1gCAPLUAYOu2M4Hq36yc6xJ34NtOCrE1v481ECmRUVSLFAUADyaUsClsBf9nbtlfPR/u3bpnnwpjW4xHy5tWSixTZnPkiw3w1jrfbZD4inVbdhmE9z1e+AMz/x9zCfVBOc454+zt5zbL0LYc0y/h8DYraGvSmicnJqDw48cUBCgmyV7V10OMgrITQdJycGKiLwG4veIN7Bf82QVYWLH3XTeKNeWzvXl7HgAmfwAwBWEdG8y0I/51q1g//qf7Vk1sBjTM8gJXtsheMYet352iQ/s6vDtI3uAJLhlMQgeKYct0zNAH/lwHgMxHvJct5QmMY7MClJE7zb3S1kYAYl2wKnvu/cAUdDnkGN5K5pO2C1twPT47CAGOCnE9Asx9mVl6uPuKhfmwreEsqvFH3rnjpdRyENs6LJBL+dRxi4lfvOJInKUdd92aNYyB8rp6+01XB/JxBDh4SHAFpAYCP34YQIufhYK4n7AQI48oqyzN1hGg0px9kmOotWPZOBwZxfxY69oCQNZJaMN7VKVYxmkAFN5nMu5vAZQ3xJuhZkI0VZGTvHSZve6Ul10AIqJSahtcPb3H8HXWkDWL8y/+Rn+y8beZRERLeNsXhz7TGnyWnQmjoFpV3jB4P8BBPqwFEf1t31KHJUBReeBb3vi71A8EluoI0NIL+fUAHJyg9VMsAaRR9wCN2bHeBRG98rGOANwSOCB4uYYjivNKlmXLGvT3qSifh8MhUIOu/eyTGqQyTRb3qTKzTqhJ3QUARnu4kgvCwA9ogkLcIioBRpx83EyAduqSOFc5dekXX4Q1Ke54SUPIhQtYT9YOwRfdRBB0Pl4enAAIEee6i2SDHcqY7T7L1GYKWx6aL1coBAsQVESNAQDgM2sXufGXDo8r1fbzdl/JTmXv51+5KgwCVM0CAhl4EoPWxy6rj8FhMeNK6WAkHY/hhjUCbh6Y5MZGALDAqzD9xyfs/N8dBgHuvBosnVFRCV4JlZbiAGf9fYZN9oW+Gm2OKB7a0uM6vqxJV06Cs+bPjbNyFb4lskajzUsCiBZ7Hc2JiMop3DyWWhMsZqXLTOvzI7xp3dlMddVuum8QSa6mKdanhdRD3bS5V1luzI+VP5KME3Hs17Vy7XRQPeI/Ah5bdx0BgmbYNPAgBkz5YyuHK3xt1qedz5YXuAvGrDMgzkq3wXju9xZyB31whGI9leJNWLmYdwdz1MAYb4uTmnoYtjIQpQBPfZJBNt13UwCFY9qcdhws8XZxr3Hqef4WBE2utld3aqTN7J+JlwrLhNH+UkaSwJR14wjg7zIetxEAytdQ39t7kKMFn7NIvYKPPe7B6VQhLoIRIi5sS742VxEANli3x56PtA2DALP5GE/d7lGCA/CEVGZwFgB6RnNzf0dZXcXp3OWV5VIZAnw+Uq5Q14mZsu/ZO2Ij3jvwU0UFqt9HOgIs4Fl9J58c80VsjXVxtzQlouB3Z8Mrwoa55HOj+9wZQXpfP3FV9ACiqUREcy0dgzlZBkYVQ04gtD5nAL9ouGW2C70GnNHEJXT0jVwYRET0MisTs2gvl4loT2AwtYLeX8uDkZKpAm8CfIBU8/Hyc2OYYcDS1HoGi6UAvZHmJACUw51WbNQ1oT59YQAvikxwn7lQWZTnojnHpFYNK66CIfMtiFk6ZKhNbCwvekoTMfEyZBiDCuhhoXbmk+VSLEaIjUcTKtjtlJxQDDjtlZCi5Bb8ALP7sAgxCUk6GI1NTBmfdgiOYnFSAdeWiO6Wd7JEUck9+iMAouUJ3qqpwa6ihcw/TwNg43Cm2mhI6vaFLgU+heMFT+sEqEbmXPozlv0xzWTdcBncDRBoLIB320ljtQCBqBEDGQkmERpLmEtHAmDzjsvEmzhQFQNsE0OAL9VXnWoIMwEOUmMAWBSIAASygC0XjYZCaAy5VuYP+Bp2AkBHouATSkkMklYrSXgwZl3b7SFGBYxVI5ktVRc9VoaUO1ttm3vMVuFPhTQnvqRHNT5s4ajC+hig3a+3/ytKAgPAiP8qoTZjNFlOexQGKSeypGBVMwHOI5IXjB4QZOIXOfbSPjcE6C+WjvRtgwzFQ0uZpl5TRTl4H79Ay4/6c5vudGFjHspFAPTIDQFi4B+GD10k9tKz2kL3CsdGUsBXYgjw/NCn9IUf0YWLR3Gdkm+vxG20ueFcPI3dxbuMFEGEbB5wHcoclcbQ4wkykamtyq9VseUVRPQLx0K3ufy8hknk1bVhMOMZwxdG5hr1KKdIEnqMbriRupwl4XOooMRg7xAuAX5tskv16P6yeA8j5o2viSQoAdbr75n4hXzn8jc8nBmeABeDEYDaJite6PmC9nkGE7q55pvsDUaAHQEJ8NUeLQFUb2o7jWzPlkeAdBsmWy0HsK2wCgHn82zZTPEdcgsWbDaiiv6BzT7F4ITWltsGXViYKXAxeo/pmODvkQBQvFjAOhU1dMG+ycFCogO2qkdzXd+bLfT8NTBkisKfgwEeAUZfBYBqRXB77YIExDzhdobrSipbmtfMCTkDvCxATChumeRXCM6/kOOJW6vBuAkzX+1Chqksd/gtcZhxbe33BxSGvpZBJupYBPjTWPLlEVQK/sJnr+eyMLumdfz8R+5LZSNAqbqeGitBReG6jBfhzoDxMKBYdja8YXcBFOaWFhAsWIUtSez/xXEj3qn4xk2MFcH9DJSlP7EJcANmHPhuhmpJArb7keu+1TiU98Gvtm6aohiktkhRGC1kG7m08TpzHM4wTllb7Vte5j6RfEXn1weM1QOhR64AgPfSlPwJ/xsCVDRc0GehbQt9lO2d4hwM5IPBkwWogADtZ/PpmpZS/vbF4CNeQxjl/ULAUFumSPF3ZSg73+G0xMMqxd9kvPvELCW9UsflfkGzb8wpLSskAnxoO5+eh7as6HKxk7EeH08B3IDIkL0xzfR5x5mmwgdcgsWAGq6HsA9ykRoAbfSNS4CiVWOBvNq5mAzQaN/kcUtkzY61TBKj/N5xlelne5TLSolxP3oFsiCoaljW09c4DcEyCj5nGnHxUqFjt1T605oSVxItHuCb6C0nPb8L1jN6SCo9G28ZgpYGZpuA2nNTWSZAYf75AdjAag45bJ/7mvnL1w6FAxANHR6UFyu7dLk62gr+dSigLCPeSa0MFX4wHAIcKMgah3a5Tvxo/DvxOnLVsjm53ssZ6TZvCgB0DiP9Li5QrVZRG/zRcI9UczKzuVge2NEOB9xNgYq4F5BhJ2YyDsQ8jBPoMQB4v0RwAhj9bY+EU2fIg4MUQFCiW0AII+npuKQfigjkJcxxWFWmi/exmpHwY1lf4nUAjYuHoUCZTo5T1RgxAjoPzifH8kyaxV5xyDnqFgYcL3ZbR04c1jHGXpPvpQ2sg+cpIqLZ4YD9WnfmC2R/MwBCExFRj1UTZQJs36AaYkPBcAhgB5a9A8WrEG0WPVxrwicAghAgJGUtCe3Hu56U8drqFfYEIm9H25kdDterIYLSRihlbUe2LaffQW9fF5DFs7fYTXkYgPXJyizIfU6wFQBklwz61DSxKoRk5JstZv+WMQG9QY7C2BI2ASqwpov3uYtaARvHKKXNm8BUt7PcvUEJMNSTa4+7vDCJ/fKpKwQ+6iKq/uE//A1lyAL0hZasUglcvBAXvDMBeCrErRwHxPsfdoWlX9Css4UGw7d9tJDILV/QEUSoLlQTohX22TxpgXjAv0w8YI6KB3Tg6MLR+VHg+C0lXgVnkYnWgYpv8v8d5nsBjBao6H5BWky2JcK9dM5/tJuWtTBHB8Bzj2oJ9NChRAJRHZHOS0qbw2I0aYYITFtwnS2H3HPm1YtL/7AslzNjfYu05eCClZRpq5UV7zJpHmrPC3gYoVVogUe1oRi+U3KwNEcf2uIc1rIqe2CtWOt012V2CXyXhOesTJ0k38dtxxUuhLnDGINnTicJXhEA/eKw90SutxoJBStymgvllNTG+vxVdKAs4FBMFv5j5wnvquH7uMM8hCeSWhjU0ZDGECkKtHXvz/jZFBVm1E3TxbRcJgEzydbwp//ORlH8KgJVrHZ3Hl9r43nRLdC9lgFwVk2ADaJGldT+7YiN0CUemdq00Xj9IIC9O7majG6rdScAjEfKQjYO+GHRpZbql7zotbki3kyLWEMkRUhTKEl4zBetaxU+EdiQyc3dV/HhTgCH9qjPx+ex7W7LBUErWo+0Y27LQ7X8XytHRYCmjDpeWarXWyhTbRHyaY6kV+ioSRLLzxnm+70IfYSsL27IP0UDWE9LKAjQazCjrcsRVTdFRX/o0LEAlKA/CgNdgwumupituGzph8YaCnWUkizYyXw4enKZB/wJUEuxDW72tMGxijDu+o3YbeS4K86NNGyDf6ZQDbxjXfey+pJJGYxsuI+IJtpb0IeOfArAwsRlNmBO72Q15f90TcYB30we4IJiG2xUgMGmry1LM/nUVSFf/UhP59dno5ajV2jAyVYz4clfLASw0razWmbBb8Wgr8dkHynrkX9v4fZA9dxizNXnU+3unz0RnNCapWB5TqDXgSSiFY11HrJS/WMUi/FmALoQUQUUJADo4ikDE4g+cZ5mRQ1xWccjud/2k7z+uVzD/AQhJwRxKsvwY2SohUVQoAV9x9n/O7Nhsoo6hOkXGVPdKgDHkbhRKNk3BKiGvh+yaKc79PptV//f37NwbDfbBP9klYKKgqG0mghXYos7W1JZXaEGD0uifPWmwJRIYLhtIAyNYVSBBxyuPehVSLVZrC29IAcpV++1AB7Ykp5SY8+EqydVljIQVXS6Skzh1NnH6QvNHKu8jKjDZFfmbshcFkN0pJ4sloOInm9+CjaqphUJ66XnlyaiDUKU3lNM5blJ7Gh5XA3etAbcWooznRmwaTjk2o0LABR2Uv2ateGu+O7PZzXUbXQIWOrRviGPsXWPNAMe/B4A7mtzkVcDvceNUVTnuP6OC7f0Zyy7VjqogiJuQoeE28ah0fc8sV630zOJ7nfsn1/zBg2M03HBOR8y2ZtEn4IraKtNPF12EC6uKgDs4zS3ucIMeKw0mjjJCavZwb5kDSnQWWRkg4hQXMmq6n4zP9C+qQovwBTj0juvyvjp29qVhWISiv4+h43Sac/MEu+LYPm9v00wSulbqMgEzefzUhXOOklXMBRicEyqidLgMCWm+QjAM5lJbUNuVSrtpyqsne1PgARd/mKUAq5st7m2RyP8UwfAuI1AIlCeyVVsxLvvDcatyvX5Oo/NeDWs2Q0AL9gyUpRfmZXXAhhF01XLWVGkdWksEY0AEH2a9Fx25CAQoRGh0yFu1Y8kAv7ykp+IqDIYmBSXB5T5yQNFKc/tS1Y0+Pd97NtyZnGCF3hsG0z2NVqF3ChYUlCnotQz7wKAOUDUCwa19PwvdQFgy0oUHMVN7a4AcMydAzESFoiztnr1c/+tuZyrFWBJGANy7NjFTdOFok5ZwV2fN/grzhn8rLN5zWs70OY/ghLHmRO2lGprRclmTwK872JlMZw4+wfDViRjRZkOQsSqJdoP42NDb9jBkPuWMkrGDvAF5iehdrJf2cP/A8SPsyHaEGnsAAAAAElFTkSuQmCC\" width=\"256\" height=\"256\"/></pattern><mask id=\"blDry\" maskUnits=\"userSpaceOnUse\" x=\"-400\" y=\"-600\" width=\"1300\" height=\"1500\"><rect x=\"-400\" y=\"-600\" width=\"1300\" height=\"1500\" fill=\"url(#blDryP)\"/></mask>\n\n        <path id=\"interiorShape\" d=\"M133,176 C129,250 131,336 142,398 C182,409 234,410 273,401 C283,330 285,250 279,170 Z\"/>\n        <clipPath id=\"interior\"><use href=\"#interiorShape\"/></clipPath>\n        <clipPath id=\"liqClip\"><path id=\"liqClipPath\" d=\"\"/></clipPath>\n      </defs>\n\n      <g id=\"boil\" filter=\"url(#b0)\">\n\n        <!-- shadow -->\n        <path id=\"shadow\" fill=\"var(--mint)\" d=\"M150,414 C200,411 300,402 358,410 C374,418 365,432 336,436 C282,443 214,441 176,431 C160,427 150,421 150,414 Z\"/>\n\n        <!-- excitement marks on the sides, shown at the end -->\n        <g id=\"ticks\" stroke-linecap=\"round\" fill=\"none\" opacity=\"0\">\n          <path d=\"M80,258 L88,284\" stroke=\"var(--ink)\" stroke-width=\"8\"/>\n          <path d=\"M96,250 L101,270\" stroke=\"var(--ink)\" stroke-width=\"7\"/>\n          <path d=\"M326,214 C334,202 344,196 354,194\" stroke=\"var(--beer)\" stroke-width=\"11\"/>\n          <path d=\"M338,246 L356,252\" stroke=\"var(--beer)\" stroke-width=\"9\"/>\n          <path d=\"M92,332 C98,348 108,356 120,358\" stroke=\"var(--beer)\" stroke-width=\"11\"/>\n        </g>\n\n        <!-- tap -->\n        <g id=\"tap\" stroke=\"var(--ink)\" stroke-width=\"8\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n          <g id=\"lever\">\n            <path d=\"M170,-80 L164,-150 C163,-162 187,-164 188,-151 L190,-80 Z\" fill=\"var(--ink)\"/>\n            <path d=\"M172,-142 L175,-96\" stroke=\"var(--mint)\" stroke-width=\"4\"/>\n          </g>\n          <rect x=\"196\" y=\"-74\" width=\"74\" height=\"22\" rx=\"6\" fill=\"var(--foam)\"/>\n          <circle cx=\"276\" cy=\"-63\" r=\"19\" fill=\"var(--mint)\"/>\n          <path d=\"M156,-86 C156,-92 204,-92 204,-86 L204,-50 C204,-42 196,-40 192,-40 L192,-20 C192,-14 168,-14 168,-20 L168,-40 C160,-40 156,-44 156,-50 Z\" fill=\"var(--foam)\"/>\n          <path d=\"M163,-80 L163,-56\" stroke=\"var(--mint)\" stroke-width=\"5\"/>\n        </g>\n\n        <!-- mug (rotates) -->\n        <g id=\"mug\">\n          <!-- fills, slightly offset from the outline like hand colouring -->\n          <g transform=\"translate(4 3)\">\n            <use href=\"#interiorShape\" fill=\"#FFF8E6\" opacity=\".55\"/>\n            <path id=\"handle\" fill=\"#FBF4E2\" fill-rule=\"evenodd\" d=\"M282,206 C320,200 348,208 352,236 C358,282 354,320 341,342 C327,358 299,360 279,354 Z M284,236 C303,231 322,236 324,252 C328,282 324,306 316,320 C306,330 292,330 282,328 Z\"/>\n            <path d=\"M336,250 C340,280 338,310 330,332\" stroke=\"var(--mint)\" stroke-width=\"7\" fill=\"none\" stroke-linecap=\"round\"/>\n          </g>\n\n          <!-- back edge of the rim -->\n          <path d=\"M128,180 C170,166 240,162 284,172\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"7\" stroke-linecap=\"round\" filter=\"url(#dry)\"/>\n\n          <!-- stream (world coordinates, cancels the tilt) -->\n          <g id=\"streamG\" stroke-linecap=\"round\" fill=\"none\">\n            <path id=\"streamInk\" stroke=\"var(--ink)\" stroke-width=\"18\" d=\"\"/>\n            <path id=\"streamBeer\" stroke=\"var(--beer)\" stroke-width=\"13\" d=\"\"/>\n          </g>\n\n          <!-- beer -->\n          <g clip-path=\"url(#interior)\">\n            <path id=\"liquid\" fill=\"var(--beer)\" d=\"\"/>\n            <g clip-path=\"url(#liqClip)\">\n              <g stroke-linecap=\"round\" fill=\"none\">\n                <path d=\"M152,190 C150,260 154,330 150,410\" stroke=\"var(--beer-dark)\" stroke-width=\"12\"/>\n                <path d=\"M198,186 C201,250 197,320 202,410\" stroke=\"var(--beer-light)\" stroke-width=\"15\"/>\n                <path d=\"M226,190 C224,240 228,300 225,410\" stroke=\"var(--beer-dark)\" stroke-width=\"7\"/>\n                <path d=\"M258,186 C262,260 256,330 260,410\" stroke=\"var(--beer-dark)\" stroke-width=\"13\"/>\n                <path d=\"M171,230 C172,280 169,330 173,380\" stroke=\"var(--beer-light)\" stroke-width=\"6\"/>\n                <path d=\"M140,380 C180,396 236,396 276,386\" stroke=\"var(--mint)\" stroke-width=\"10\"/>\n              </g>\n              <g id=\"bubbles\" fill=\"var(--beer-light)\"></g>\n            </g>\n            <path id=\"foamLine\" fill=\"none\" stroke=\"var(--mint)\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-dasharray=\"34 10 20 16 8 12\" d=\"\"/>\n            <path id=\"foam\" fill=\"var(--foam)\" d=\"\"/>\n          </g>\n\n          <!-- glass highlights -->\n          <g stroke=\"#FFFDF5\" stroke-linecap=\"round\" fill=\"none\" opacity=\".8\">\n            <path d=\"M150,204 C146,262 148,320 153,372\" stroke-width=\"7\"/>\n            <path d=\"M163,214 L163,246\" stroke-width=\"4\"/>\n          </g>\n\n          <!-- ink outline: two passes of different width = lively brush -->\n          <g filter=\"url(#dry)\" fill=\"none\" stroke=\"var(--ink)\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n            <g id=\"inkMug\" stroke-width=\"9\">\n              <path d=\"M128,180 C123,250 125,340 138,406 C180,419 236,421 279,410 C289,330 291,250 284,172\"/>\n              <path d=\"M128,180 C170,190 240,188 284,172\"/>\n              <path d=\"M141,392 C190,402 236,402 276,394\" stroke-width=\"6\"/>\n              <path d=\"M283,206 C320,200 348,208 352,236 C358,282 354,320 341,342 C327,358 299,360 280,354\"/>\n              <path d=\"M284,236 C303,231 322,236 324,252 C328,282 324,306 316,320 C306,330 292,330 283,328\"/>\n              <path d=\"M244,214 L268,212\" stroke-width=\"5\"/>\n            </g>\n            <use href=\"#inkMug\" transform=\"translate(2 1.5)\" stroke-width=\"4\"/>\n          </g>\n          <text x=\"236\" y=\"236\" font-family=\"Amatic SC, cursive\" font-weight=\"700\" font-size=\"21\" fill=\"var(--ink)\">0,5</text>\n\n          <!-- face -->\n          <g id=\"face\" fill=\"none\" stroke=\"var(--ink)\" stroke-linecap=\"round\" filter=\"url(#dry)\">\n            <g id=\"eyes\" stroke-width=\"14\">\n              <path id=\"eyeL\" d=\"M181,262 L183,293\" pathLength=\"1\" stroke-dasharray=\"1\" stroke-dashoffset=\"1\"/>\n              <path id=\"eyeR\" d=\"M234,260 L236,291\" pathLength=\"1\" stroke-dasharray=\"1\" stroke-dashoffset=\"1\"/>\n            </g>\n            <path id=\"smile\" stroke-width=\"10\" pathLength=\"1\" stroke-dasharray=\"1\" stroke-dashoffset=\"1\"\n                  d=\"M154,323 L164,317 M162,320 C172,352 230,356 251,316 M248,313 L259,320\"/>\n          </g>\n\n          <!-- foam drip -->\n          <g id=\"drip\" fill=\"none\" stroke-linecap=\"round\">\n            <path id=\"dripInk\" d=\"M125,204 C119,228 124,252 119,280\" stroke=\"var(--ink)\" stroke-width=\"22\" pathLength=\"1\" stroke-dasharray=\"1\" stroke-dashoffset=\"1\"/>\n            <path id=\"dripFoam\" d=\"M125,204 C119,228 124,252 119,280\" stroke=\"var(--foam)\" stroke-width=\"11\" pathLength=\"1\" stroke-dasharray=\"1\" stroke-dashoffset=\"1\"/>\n          </g>\n\n          <!-- foam head: built from bubbles; outline = union of circles -->\n          <g id=\"head\">\n            <g id=\"headInk\" fill=\"var(--ink)\" filter=\"url(#dry)\"></g>\n            <g id=\"headMint\" fill=\"var(--mint)\"></g>\n            <g id=\"headFill\" fill=\"var(--foam)\"></g>\n            <g id=\"swirls\" fill=\"none\" stroke=\"var(--ink)\" stroke-linecap=\"round\" stroke-width=\"4.5\" opacity=\"0\">\n              <path d=\"M184,160 C176,152 188,142 196,150 C202,157 192,164 188,157\"/>\n              <path d=\"M240,154 C234,148 244,140 250,146\"/>\n            </g>\n          </g>\n        </g>\n\n        <!-- bubbles flying out of the foam -->\n        <g id=\"outBubbles\" fill=\"var(--foam)\" stroke=\"var(--ink)\" stroke-width=\"6\" opacity=\"0\">\n          <circle id=\"ob1\" cx=\"300\" cy=\"128\" r=\"13\"/>\n          <circle id=\"ob2\" cx=\"334\" cy=\"92\" r=\"7\" fill=\"var(--ink)\"/>\n        </g>\n      </g>\n    </svg>\n\n    <div class=\"bl-caption\" aria-live=\"polite\">\n      <span class=\"bl-status\" id=\"blStatus\">leštíme sklenici…</span>\n      <span class=\"bl-liters\" id=\"blLiters\">0,00 l</span>\n    </div>\n  </div>\n</div>\n\n");
})();

/*
  BeerLoader
  - by default it simulates progress and finishes after window.load
    (but not before MIN_TIME, so the animation can play out).
  - manual control:
      BeerLoader.setProgress(0.4)   // 0..1
      BeerLoader.done()
  - when the loader is gone, 'beerloader:done' is dispatched on document.
*/
(() => {
  const MIN_TIME = 3300;     // ms, minimum pour duration
  const POUR_RATE = .55;     // max pour speed, share of the mug per second

  const $ = id => document.getElementById(id);
  const root = $('beerLoader');
  const el = {
    boil: $('boil'), mug: $('mug'), shadow: $('shadow'), lever: $('lever'),
    streamG: $('streamG'), streamInk: $('streamInk'), streamBeer: $('streamBeer'),
    liquid: $('liquid'), liqClip: $('liqClipPath'), foam: $('foam'), foamLine: $('foamLine'),
    bubbles: $('bubbles'), swirls: $('swirls'), eyes: $('eyes'), eyeL: $('eyeL'), eyeR: $('eyeR'),
    smile: $('smile'), dripInk: $('dripInk'), dripFoam: $('dripFoam'), ticks: $('ticks'),
    outBubbles: $('outBubbles'), ob1: $('ob1'), ob2: $('ob2'),
    status: $('blStatus'), liters: $('blLiters')
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const PX = 205, PY = 410;            // mug pivot (centre of the base)
  const BOTTOM_LEVEL = 448, FULL_LEVEL = 206;
  const SPOUT_X = 180, SPOUT_Y = -20;
  const STEPS = [
    [0,   'leštíme sklenici…'],
    [.12, 'nakláníme pod pětačtyřicet…'],
    [.32, 'točíme po stěně, pomalu…'],
    [.58, 'narovnáváme, ať vyroste pěna…'],
    [.85, 'doléváme po rysku…']
  ];

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const sm = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  const lerp = (a, b, k) => a + (b - a) * k;
  const f1 = n => n.toFixed(1);

  // bubbles inside the beer
  const NS = 'http://www.w3.org/2000/svg';
  const bubbles = Array.from({ length: 18 }, () => {
    const c = document.createElementNS(NS, 'circle');
    el.bubbles.appendChild(c);
    const b = { c, x0: 145 + Math.random() * 125, y: 300 + Math.random() * 110,
                r: 1.6 + Math.random() * 2.6, v: 22 + Math.random() * 36, ph: Math.random() * 6 };
    c.setAttribute('r', b.r);
    return b;
  });

  // foam head: [cx, cy, r, delay]
  const RIM_Y = 176;
  const HEAD = [
    [128,197,15,.00],[160,201,17,.06],[194,203,17,.02],[228,202,17,.10],[261,199,16,.04],[289,193,14,.14],
    [166,184,23,.16],[205,181,28,.12],[246,183,23,.22],
    [140,170,20,.30],[178,154,25,.38],[219,149,25,.46],[258,161,22,.34],[287,177,16,.42]
  ].map(([cx, cy, r, d], i) => {
    const mk = (g) => { const c = document.createElementNS(NS, 'circle'); g.appendChild(c); return c; };
    return { cx, cy, r, d, ph: i * 1.7, ink: mk($('headInk')), mint: mk($('headMint')), fill: mk($('headFill')) };
  });
  const backOut = k => { const c = 2.2; k -= 1; return 1 + (c + 1) * k * k * k + c * k * k; };

  // hand-drawn "boil" without filters: every static line gets three slightly
  // bent copies (a smooth wave, so neighbouring points move together) and they are swapped
  function lineBoil(scope, amp) {
    const PH = [[0.3, 2.1], [2.6, 4.4], [4.9, 0.8]];
    const NUM = /-?\d*\.?\d+/g;
    const items = [];
    scope.querySelectorAll('path[d]').forEach(p => {
      const d = p.getAttribute('d');
      if (!d || /[^MLCQZ\d\s,.\-]/.test(d)) return;
      const n = d.match(NUM).map(Number);
      const vars = PH.map(([a, b]) => { let k = 0; return d.replace(NUM, () => {
        const i = k++, x = i % 2 ? n[i - 1] : n[i], y = i % 2 ? n[i] : n[i + 1];
        const o = i % 2 ? amp * Math.sin(x * .05 + b) * Math.cos(y * .021 + a) : amp * Math.sin(y * .045 + a) * Math.cos(x * .018 + b);
        return (n[i] + o).toFixed(1);
      }); });
      items.push({ p, vars, cur: d });
    });
    return idx => {
      for (let j = items.length - 1; j >= 0; j--) {
        const it = items[j];
        if (it.p.getAttribute('d') !== it.cur) { items.splice(j, 1); continue; } // redrawn by the animation: leave it alone
        it.cur = it.vars[(idx + j) % 3];
        it.p.setAttribute('d', it.cur);
      }
    };
  }
  // phones: SVG noise filters re-run on every frame there and stutter,
  // so the lines wobble by swapping bent copies instead
  const lite = matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) < 600;
  if (lite) {
    root.classList.add('is-lite');
    el.boil.removeAttribute('filter');
    root.querySelectorAll('[filter]').forEach(n => {
      if (n.getAttribute('filter') === 'url(#dry)') n.setAttribute('mask', 'url(#blDry)');
      n.removeAttribute('filter');
    });
  }
  const wobble = lite ? lineBoil(el.boil, 2.4) : null;

  // no page scrolling under the loader (iOS ignores overflow:hidden on body alone)
  document.documentElement.classList.add('bl-lock');
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  scrollTo(0, 0);
  const block = e => e.preventDefault();
  root.addEventListener('touchmove', block, { passive: false });
  root.addEventListener('wheel', block, { passive: false });
  const unlock = () => {
    document.documentElement.classList.remove('bl-lock');
    document.body.classList.remove('is-loading');
  };

  // line boil
  let boilIdx = 0;
  const boilTimer = reduce ? null : setInterval(() => {
    boilIdx = (boilIdx + 1) % 3;
    if (lite) wobble(boilIdx);
    else el.boil.setAttribute('filter', `url(#b${boilIdx})`);
  }, 120);

  // state
  const t0 = performance.now();
  let last = t0, shown = 0, target = 0, manual = false;
  let loaded = document.readyState === 'complete';
  let finishedAt = null, leaving = false, stepIdx = -1;
  let prevA = null, slosh = 0, sloshV = 0;
  let nextJump = t0 + 350;
  addEventListener('load', () => { loaded = true; });

  function setStatus(text, final) {
    el.status.textContent = text;
    el.status.classList.remove('pop');
    void el.status.offsetWidth;
    el.status.classList.add('pop');
    el.status.classList.toggle('final', !!final);
  }

  function frame(now) {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const t = (now - t0) / 1000;

    // --- progress ---
    if (!manual && !loaded && now > nextJump && target < .9) {
      target = Math.min(.9, target + .05 + Math.random() * .15);   // uneven steps, like a real load
      nextJump = now + 200 + Math.random() * 520;
    }
    if (!manual && loaded && target < .9) target = Math.min(.9, target + dt * .8);
    if (loaded && now - t0 > MIN_TIME) target = 1;
    if (reduce && loaded) { target = 1; shown = 1; }

    if (t > .55 && finishedAt === null) {
      shown += clamp((target - shown) * dt * 4, 0, POUR_RATE * dt);
      if (target === 1 && shown > .993) { shown = 1; finishedAt = now; }
    }
    const p = shown;
    const fin = finishedAt === null ? -1 : (now - finishedAt) / 1000;

    root.setAttribute('aria-valuenow', Math.round(p * 100));
    el.liters.textContent = (p * .5).toFixed(2).replace('.', ',') + ' l';

    // --- captions ---
    if (fin < 0) {
      let i = 0; for (let k = 0; k < STEPS.length; k++) if (p >= STEPS[k][0]) i = k;
      if (i !== stepIdx) { stepIdx = i; setStatus(STEPS[i][1]); }
    } else if (stepIdx !== 99 && fin > .12) {
      stepIdx = 99; setStatus('na zdraví!', true);
    }

    // --- mug tilt: held at an angle, then straightened ---
    const a = -15 * (1 - sm(.18, .8, p));
    const ar = a * Math.PI / 180, ca = Math.cos(ar), sa = Math.sin(ar);
    if (prevA === null) prevA = a;
    const omega = (a - prevA) / Math.max(dt, .001); prevA = a;
    sloshV += (-95 * slosh - 5.5 * sloshV - omega * .05) * dt;
    slosh += sloshV * dt;

    let sx = 1, sy = 1;
    if (fin >= 0) {
      const k = Math.exp(-fin * 6) * Math.sin(fin * 17);
      sx = 1 + .05 * k; sy = 1 - .06 * k;
      if (fin < .02) sloshV += .9;
    }
    el.mug.setAttribute('transform',
      `translate(${PX} ${PY}) rotate(${f1(a)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(${-PX} ${-PY})`);
    el.shadow.setAttribute('transform', `translate(${f1(a * 1.6)} 0)`);

    // --- tap ---
    const pull = fin < 0 ? sm(.1, .32, t) : 1 - sm(0, .22, fin);
    el.lever.setAttribute('transform', `rotate(${f1(lerp(6, -26, pull))} 180 -82)`);

    // --- level and surface ---
    const level = lerp(BOTTOM_LEVEL, FULL_LEVEL, p);
    const slope = Math.tan(-ar) + slosh;
    const surfW = PY + (level - PY) * ca;                   // surface height in world coords
    const pouring = fin < 0 ? sm(.3, .52, t) : 1 - sm(0, .2, fin);
    const ix = PX + (SPOUT_X - PX) * ca + (surfW - PY) * sa; // where the stream hits (mug coords)
    const amp = .8 + 2.2 * pouring;
    const surface = x =>
      level + slope * (x - 205)
      + amp * (Math.sin(x * .07 + t * 5.1) * .6 + Math.sin(x * .13 - t * 7.3) * .4)
      - pouring * 4 * Math.exp(-(((x - ix) / 13) ** 2));

    let top = '', line = '';
    const pts = [];
    for (let x = 116; x <= 300; x += 6) { const y = surface(x); pts.push([x, y]); }
    pts.forEach(([x, y], i) => { top += (i ? 'L' : 'M') + x + ',' + f1(y); });
    const liqD = top + 'L300,470L116,470Z';
    el.liquid.setAttribute('d', liqD);
    el.liqClip.setAttribute('d', liqD);

    // foam on the surface
    const ft = 2 + 15 * sm(.42, 1, p) + 3 * pouring * sm(.05, .3, p);
    let foamD = '';
    pts.forEach(([x, y], i) => {
      const yt = y - ft - 1.6 * Math.sin(x * .16 + 1) - .8 * Math.sin(x * .29 + t * 1.6);
      foamD += (i ? 'L' : 'M') + x + ',' + f1(yt);
    });
    for (let i = pts.length - 1; i >= 0; i--) foamD += 'L' + pts[i][0] + ',' + f1(pts[i][1] + 1.5);
    el.foam.setAttribute('d', foamD + 'Z');
    pts.forEach(([x, y], i) => { line += (i ? 'L' : 'M') + x + ',' + f1(y + 4); });
    el.foamLine.setAttribute('d', line);

    // bubbles
    bubbles.forEach(b => {
      b.y -= b.v * dt;
      const x = b.x0 + Math.sin(t * 2.2 + b.ph) * 2.2;
      if (b.y < surface(x) + 4) { b.y = 405 + Math.random() * 20; b.x0 = 145 + Math.random() * 125; }
      b.c.setAttribute('cx', f1(x)); b.c.setAttribute('cy', f1(b.y));
    });

    // --- stream ---
    el.streamG.setAttribute('transform', `rotate(${f1(-a)} ${PX} ${PY})`);
    // mug bottom straight below the tap
    const xl = (SPOUT_X - PX - 12 * sa) / ca;
    const bottomW = PY + xl * sa - 12 * ca;
    const endY = Math.min(surfW + 10, bottomW);
    let sTop = SPOUT_Y, sBot = endY;
    if (fin < 0) sBot = lerp(SPOUT_Y, endY, sm(.3, .5, t));
    else sTop = lerp(SPOUT_Y, endY, sm(0, .22, fin));
    if (sBot - sTop > 2) {
      const sway = Math.sin(t * 9) * 1.5;
      const mid = (sTop + sBot) / 2;
      const d = `M${SPOUT_X},${f1(sTop)} Q${f1(SPOUT_X + sway)},${f1(mid)} ${SPOUT_X},${f1(sBot)}`;
      const w = fin < 0 ? 1 : 1 - .5 * sm(0, .22, fin);
      el.streamInk.setAttribute('d', d); el.streamBeer.setAttribute('d', d);
      el.streamInk.setAttribute('stroke-width', f1(23 * w));
      el.streamBeer.setAttribute('stroke-width', f1(13 * w));
    } else {
      el.streamInk.setAttribute('d', ''); el.streamBeer.setAttribute('d', '');
    }

    // --- foam head ---
    // fa: how much foam rose above the rim. Starts while topping up,
    // keeps growing after the tap closes, then settles a little.
    let fa = .4 * sm(.86, 1, p);
    if (fin >= 0) fa = .4 + .7 * sm(0, .75, fin) - .1 * sm(.75, 1.4, fin);
    const spawnY = Math.max(RIM_Y + 18, level - ft + 10);
    HEAD.forEach(c => {
      const k0 = clamp((fa - c.d) / .38, 0, 1);
      const k = k0 > 0 ? backOut(k0) : 0;
      const breathe = k0 >= 1 ? Math.sin(t * 2.3 + c.ph) * .7 : 0;
      const r = Math.max(0, c.r * k + breathe);
      const cy = lerp(spawnY, c.cy, Math.min(1, k));
      // outline -> mint shadow -> white bubble shifted up-left: leaves a shadow crescent bottom-right
      [c.ink, c.mint].forEach(n => { n.setAttribute('cx', c.cx); n.setAttribute('cy', f1(cy)); });
      c.ink.setAttribute('r', r > .5 ? f1(r + 4.5) : 0);
      c.mint.setAttribute('r', f1(r));
      c.fill.setAttribute('cx', f1(c.cx - r * .1)); c.fill.setAttribute('cy', f1(cy - r * .13));
      c.fill.setAttribute('r', f1(r * .9));
    });
    el.swirls.setAttribute('opacity', sm(.85, 1.02, fa));

    // --- finale: drip, face, bubbles, marks ---
    const F = fin < 0 ? 0 : 1;
    const drip = F * sm(.15, .85, fin);
    el.dripInk.setAttribute('stroke-dashoffset', 1 - drip);
    el.dripFoam.setAttribute('stroke-dashoffset', 1 - drip);
    el.eyeL.setAttribute('stroke-dashoffset', 1 - F * sm(.3, .45, fin));
    el.eyeR.setAttribute('stroke-dashoffset', 1 - F * sm(.38, .53, fin));
    el.smile.setAttribute('stroke-dashoffset', 1 - F * sm(.5, .85, fin));
    const blink = F * (1 - .9 * Math.sin(Math.PI * sm(1.12, 1.28, fin)));
    el.eyes.setAttribute('transform', `translate(0 277) scale(1 ${F ? blink.toFixed(3) : 1}) translate(0 -277)`);

    const tk = F * sm(.08, .3, fin);
    el.ticks.setAttribute('opacity', tk);
    const tks = tk ? 1 + .25 * Math.exp(-fin * 7) * Math.sin(fin * 20) : 1;
    el.ticks.setAttribute('transform', `translate(210 280) scale(${tks.toFixed(3)}) translate(-210 -280)`);

    const ob = F * sm(.3, .5, fin);
    el.outBubbles.setAttribute('opacity', ob);
    const rise = F ? Math.max(0, fin - .3) : 0;
    el.ob1.setAttribute('transform', `translate(${f1(-30 * (1 - ob))} ${f1(40 * (1 - ob) - rise * 14)})`);
    el.ob2.setAttribute('transform', `translate(${f1(-50 * (1 - ob) + Math.sin(rise * 4) * 3)} ${f1(70 * (1 - ob) - rise * 22)})`);

    // --- exit ---
    if (fin > (reduce ? .4 : 1.55) && !leaving) {
      leaving = true;
      root.classList.add('is-leaving');
      unlock();
      document.dispatchEvent(new CustomEvent('beerloader:leave'));
      setTimeout(() => {
        clearInterval(boilTimer);
        root.remove();
        document.dispatchEvent(new CustomEvent('beerloader:done'));
      }, 1400);
    }
    if (!root.isConnected) return;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  window.BeerLoader = {
    setProgress(v) { manual = true; target = Math.max(target, clamp(+v || 0, 0, 1)); },
    done() { manual = true; loaded = true; }
  };
})();
