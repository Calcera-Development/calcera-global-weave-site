/* a screenshot as a browser window set into the lit panel, full width from its top edge, running off the panel's foot */
const Shot = ({ src, alt, w, h, url, eager, place }: { src: string; alt: string; w: number; h: number; url?: string; eager?: boolean; place?: string }) => (
  <div className={place ? `shot ${place}` : "shot"}>
    <div className="shot__bar" aria-hidden="true"><i /><i /><i />{url && <span>{url}</span>}</div>
    <img src={src} alt={alt} width={w} height={h} loading={eager ? "eager" : "lazy"} />
  </div>
);

export default Shot;
