import { Link } from 'react-router';

export default function Industries() {
  return (
    <>

      <div>
        <section className="page-hero" aria-labelledby="industries-pg-title" style={{ position: "relative", overflow: "hidden" }}>
          <img src="/images/distribution-aerial.webp" alt="" aria-hidden="true" fetchPriority="high" width="667" height="500" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
          <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg, rgba(11,26,44,.95) 0%, rgba(11,26,44,.85) 50%, rgba(11,26,44,.55) 100%)" }}></div>
          <div className="wrap" style={{ position: "relative", display: "flex", flexDirection: "column", gap: "20px" }}>
            <nav className="crumb" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span aria-current="page">Industries We Serve</span></nav>
            <span className="eyebrow" style={{ color: "#C9A45C" }}>Industries we serve</span>
            <h1 id="industries-pg-title" className="h1" style={{ color: "#FFFFFF", fontSize: "52px", maxWidth: "820px" }}>Logistics support for the sectors that keep Nigeria moving.</h1>
            <p className="lead" style={{ color: "#C5CEDA", maxWidth: "680px" }}>If your business moves raw materials, stock or finished goods by road, we can help coordinate it.</p>
          </div>
        </section>

        <section className="sec" aria-label="Industries">
          <div className="wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 440px), 1fr))", gap: "24px" }}>

              <article className="card" style={{ padding: "0", overflow: "hidden", display: "flex", flexDirection: "column" }}>

                  <img loading="lazy" decoding="async" src="/images/forklift-warehouse.webp" alt="Forklift in a warehouse of industrial materials" width="900" height="600" style={{ display: "block", width: "100%", height: "240px", objectFit: "cover" }} />


                <div style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "12px", flex: "1" }}>
                  <span className="eyebrow">01</span>
                  <h2 className="h3" style={{ fontSize: "23px" }}>Manufacturing and Industrial Production</h2>
                  <p className="muted" style={{ flex: "1" }}>We support manufacturers with the transportation of raw materials, production inputs, machinery and finished goods between factories, warehouses and distribution centres.</p>
                  <div><Link className="link" to="/contact" aria-label="Discuss your Manufacturing and Industrial Production requirement">Discuss your requirement →</Link></div>
                </div>
              </article>

              <article className="card" style={{ padding: "0", overflow: "hidden", display: "flex", flexDirection: "column" }}>

                  <img loading="lazy" decoding="async" src="/images/food-production-line.webp" alt="Workers on a food production line" width="800" height="800" style={{ display: "block", width: "100%", height: "240px", objectFit: "cover" }} />


                <div style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "12px", flex: "1" }}>
                  <span className="eyebrow">02</span>
                  <h2 className="h3" style={{ fontSize: "23px" }}>Food and Beverage</h2>
                  <p className="muted" style={{ flex: "1" }}>We coordinate the transportation of packaged food, beverages, ingredients and commercial supplies using suitable vehicles for different cargo requirements.</p>
                  <div><Link className="link" to="/contact" aria-label="Discuss your Food and Beverage requirement">Discuss your requirement →</Link></div>
                </div>
              </article>

              <article className="card" style={{ padding: "0", overflow: "hidden", display: "flex", flexDirection: "column" }}>

                  <img loading="lazy" decoding="async" src="/images/warehouse-aisle.webp" alt="Warehouse aisle lined with palletised cartons" width="800" height="446" style={{ display: "block", width: "100%", height: "240px", objectFit: "cover" }} />


                <div style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "12px", flex: "1" }}>
                  <span className="eyebrow">03</span>
                  <h2 className="h3" style={{ fontSize: "23px" }}>Packaging and Plastics</h2>
                  <p className="muted" style={{ flex: "1" }}>We provide haulage coordination for packaging materials, plastic products, containers, rolls and other industrial packaging supplies.</p>
                  <div><Link className="link" to="/contact" aria-label="Discuss your Packaging and Plastics requirement">Discuss your requirement →</Link></div>
                </div>
              </article>

              <article className="card" style={{ padding: "0", overflow: "hidden", display: "flex", flexDirection: "column" }}>


                  <div className="ph" role="img" aria-label="Paints and building materials photo to be supplied" style={{ height: "240px", borderRadius: "0" }}><span className="ph-tag">Industry photo</span></div>

                <div style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "12px", flex: "1" }}>
                  <span className="eyebrow">04</span>
                  <h2 className="h3" style={{ fontSize: "23px" }}>Paints and Building Materials</h2>
                  <p className="muted" style={{ flex: "1" }}>We support the movement of paints, coatings, construction materials and other building-related products across different locations.</p>
                  <div><Link className="link" to="/contact" aria-label="Discuss your Paints and Building Materials requirement">Discuss your requirement →</Link></div>
                </div>
              </article>

              <article className="card" style={{ padding: "0", overflow: "hidden", display: "flex", flexDirection: "column" }}>

                  <img loading="lazy" decoding="async" src="/images/truck-loading-dusk.webp" alt="Pallets of boxed goods being loaded onto a truck" width="800" height="800" style={{ display: "block", width: "100%", height: "240px", objectFit: "cover" }} />


                <div style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "12px", flex: "1" }}>
                  <span className="eyebrow">05</span>
                  <h2 className="h3" style={{ fontSize: "23px" }}>FMCG and Consumer Goods</h2>
                  <p className="muted" style={{ flex: "1" }}>We coordinate the transportation and distribution of fast-moving consumer goods, packaged products and supplies between manufacturers, distributors and retailers.</p>
                  <div><Link className="link" to="/contact" aria-label="Discuss your FMCG and Consumer Goods requirement">Discuss your requirement →</Link></div>
                </div>
              </article>

              <article className="card" style={{ padding: "0", overflow: "hidden", display: "flex", flexDirection: "column" }}>

                  <img loading="lazy" decoding="async" src="/images/bagged-pallets.webp" alt="Pallets of bagged agricultural produce" width="553" height="580" style={{ display: "block", width: "100%", height: "240px", objectFit: "cover" }} />


                <div style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "12px", flex: "1" }}>
                  <span className="eyebrow">06</span>
                  <h2 className="h3" style={{ fontSize: "23px" }}>Agriculture and Agro-processing</h2>
                  <p className="muted" style={{ flex: "1" }}>We support the movement of agricultural produce, processed goods, raw materials and bulk supplies from farms, processing facilities and warehouses.</p>
                  <div><Link className="link" to="/contact" aria-label="Discuss your Agriculture and Agro-processing requirement">Discuss your requirement →</Link></div>
                </div>
              </article>

              <article className="card" style={{ padding: "0", overflow: "hidden", display: "flex", flexDirection: "column" }}>

                  <img loading="lazy" decoding="async" src="/images/distribution-aerial.webp" alt="Aerial view of trucks at a distribution centre" width="667" height="500" style={{ display: "block", width: "100%", height: "240px", objectFit: "cover" }} />


                <div style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "12px", flex: "1" }}>
                  <span className="eyebrow">07</span>
                  <h2 className="h3" style={{ fontSize: "23px" }}>Wholesale and Distribution</h2>
                  <p className="muted" style={{ flex: "1" }}>We provide transportation support for wholesalers and distributors moving goods between warehouses, businesses, retailers and other destinations.</p>
                  <div><Link className="link" to="/contact" aria-label="Discuss your Wholesale and Distribution requirement">Discuss your requirement →</Link></div>
                </div>
              </article>

              <article className="card" style={{ padding: "0", overflow: "hidden", display: "flex", flexDirection: "column" }}>

                  <img loading="lazy" decoding="async" src="/images/forklift-flatbed.webp" alt="Forklift loading materials onto a flatbed truck on site" width="1000" height="656" style={{ display: "block", width: "100%", height: "240px", objectFit: "cover" }} />


                <div style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "12px", flex: "1" }}>
                  <span className="eyebrow">08</span>
                  <h2 className="h3" style={{ fontSize: "23px" }}>Construction and Infrastructure</h2>
                  <p className="muted" style={{ flex: "1" }}>We coordinate the transportation of construction materials, industrial equipment and heavy cargo to project sites and other locations.</p>
                  <div><Link className="link" to="/contact" aria-label="Discuss your Construction and Infrastructure requirement">Discuss your requirement →</Link></div>
                </div>
              </article>

          </div>
        </section>

        <section className="sec" aria-labelledby="industries-cta-title" style={{ paddingTop: "0" }}>
          <div className="wrap">
            <div className="on-dark cta-box" style={{ borderRadius: "14px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "32px", borderTop: "4px solid #C9A45C" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "600px" }}>
                <h2 id="industries-cta-title" className="h2" style={{ color: "#FFFFFF" }}>Don't see your sector?</h2>
                <p className="lead">Tell us what you move. We'll let you know honestly whether it's a fit.</p>
              </div>
              <Link className="btn btn-gold" to="/contact">Discuss your industry requirements</Link>
            </div>
          </div>
        </section>
      </div>


    </>
  );
}
