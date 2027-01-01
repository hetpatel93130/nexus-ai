import Link from "next/link";
import Image from "next/image";

export function BrandMark({className=""}:{className?:string}) {
    return <span className={`nx-mark ${className}`} aria-hidden="true"><Image src="/nexus-mark-light.png" alt="" width={96} height={96} draggable={false}/></span>;
}

export function Brand({href="/",compact=false}:{href?:string;compact?:boolean}) {
    return <Link className="nx-brand" href={href} aria-label="Nexus AI home"><BrandMark/>{!compact&&<span>Nexus<span className="nx-brand-ai"> AI</span></span>}</Link>;
}

/** The particles are prepainted radial gradients, translated as a single layer.
 * No canvas, JS animation loop, blur filter, or pointer tracking. */
export function Atmosphere({variant="workspace"}:{variant?:"workspace"|"landing"|"pro"}) {
    return <div aria-hidden="true" className={`nx-atmosphere nx-atmosphere--${variant}`}><div className="nx-atmosphere-light"/></div>;
}
