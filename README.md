# Zhou Lab at the University of Florida

A static site for the Department of Biology's Zhou Lab. Open `index.html` in a browser to preview it. The page uses relative paths, local graphics, and system fonts. No package installation or build is needed.

## GitHub Pages

1. Use a dedicated website repository. Copy the contents of this directory to the root of its `main` branch, keeping `index.html`, `styles.css`, `site.js`, `.nojekyll`, and `assets/` together.
2. Under **Settings → Pages**, select **Deploy from a branch**, then **main** and **/(root)**. Save.
3. Use **Visit site** after the deployment finishes. Check the figures, publication links and contact email at the published address.

The same files work at a repository subpath or at a domain root. The package leaves custom domains and DNS settings untouched. See [GitHub’s publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Updating the site

- Edit the text directly in `index.html`. The team list uses a name and role per row in `.roster`. Update the year on the group photo when replacing it.
- Add a publication by copying one `.paper` link. Set its DOI, year, title, author line, and venue. The first five entries appear initially. The “Show more” button counts the remaining papers automatically.
- Research software links point to the respective project repositories. Edit `styles.css` for layout and colors, and `site.js` for the menu, figures, and publication list.

## Figure sources

1. The opening adaptive landscape is a vector redraw of Figure 2 on p. 358 of Sewall Wright’s *The Roles of Mutation, Inbreeding, Crossbreeding and Selection in Evolution*, Proceedings of the Sixth International Congress of Genetics (1932), 356–366. See the [original drawing reproduced in Quanta Magazine](https://www.quantamagazine.org/evolution-landscapes-predict-whats-next-for-covid-virus-20220111/). Plus signs mark peaks and minus signs mark valleys.
2. GB1 fitness values come from [Wu et al., 2016](https://doi.org/10.7554/eLife.16965), supplementary file 1. The two lines connect VDGV to VDAV and VDGA to VDAA. The labels refer to positions 39, 40, 41, and 54.
3. The SMN1 matrix summarizes [Wong et al., 2018](https://doi.org/10.1016/j.molcel.2018.07.033) using the [data distributed with vcregression](https://github.com/davidmccandlish/vcregression). It averages the finite SMN1 percent-spliced-in measurements for GU donor sites, grouped by the bases at −1 and +5. The 15,711 observations contribute equally within each cell. Values are rounded to one decimal place.

[Zhou et al., 2022](https://doi.org/10.1073/pnas.2204233119) analyze both datasets. The figures here were drawn for this page. The group photo and portrait come from the lab.
