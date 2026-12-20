# Avyanta Labs

A one-page draft for an India-based team that builds data and AI tools for pharmaceutical distributors and manufacturers in Delhi NCR.

## Run the page

Open `public/index.html` or run the command below and visit <http://127.0.0.1:8080>.

```sh
python3 -m http.server 8080 --directory public --bind 127.0.0.1
```

## Design decisions

- The opening question comes from the buyer’s working day. An original drawing of a dispatch bay connects that question to the stock alerts example.
- Cream paper, dark green ink and burnt orange tie the warehouse illustration to the order slip. Lora sets the headings and DM Sans sets the body. Both fonts ship locally with their licences.
- Each example opens with a mouse, touch or keyboard. On larger screens the paper slip changes with the selected example. On a phone the explanation takes the full width. The native disclosures also work with JavaScript disabled.
- The wording follows the supplied company context. The closing contact button uses the reserved placeholder `hello@example.com` until the company chooses its address. No forms, tracking or third-party assets are required.

## Deployment and review

Vercel serves `public/` as a static site from this repository. There are no dependencies or build commands. Keep the draft at its Vercel address. The page requests no indexing. The intended review covers all five examples, the stock-alert link, keyboard navigation and the mobile layout.

### Branch review checklist

The GitHub repository is now connected to the existing Vercel Hobby project. Review the branch deployment from the pull request before merging into `main`.

- On a narrow phone screen, check that the navigation, headings and order slip fit without horizontal scrolling.
- Follow **Explore stock alerts** and open each of the five examples.
- On a desktop, check keyboard focus, the changing order slip and the placeholder contact link.
- After merging, confirm that the production deployment completes and the public draft still loads.
