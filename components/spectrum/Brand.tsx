import Link from "next/link";

export function BrandMark({className="",luminous=false}:{className?:string;luminous?:boolean}) {
    return <span className={`nx-mark ${luminous?"nx-mark--luminous":""} ${className}`} aria-hidden="true">
        <span className="nx-mark-halo"/>
        <span className="nx-mark-shape"><span className="nx-mark-glint"/></span>
    </span>;
}

export function Brand({href="/",compact=false}:{href?:string;compact?:boolean}) {
    return <Link className="nx-brand" href={href} aria-label="Nexus AI home"><BrandMark/>{!compact&&<span>Nexus<span className="nx-brand-ai"> AI</span></span>}</Link>;
}

export { Atmosphere } from "./Atmosphere";
