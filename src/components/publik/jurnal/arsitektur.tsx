import { DawnStage } from "./panggung";
import Image from "next/image";
import { Icon } from "../retro-icon";

export function Branch() {
  return (
    <svg
      className="journal-branch"
      viewBox="0 0 270 240"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      aria-hidden="true"
    >
      <path d="M-5 249Q77 145 204 51M12 226Q37 118 77 44M85 157Q167 140 248 154M56 187Q95 182 180 212" />
      {[
        [73, 49, 23],
        [55, 90, -31],
        [43, 119, 50],
        [31, 155, -29],
        [25, 179, 49],
        [191, 61, 48],
        [165, 83, 4],
        [152, 94, 80],
        [121, 123, 13],
        [98, 144, -8],
        [204, 149, 93],
        [177, 148, 55],
        [155, 148, 132],
        [114, 152, 70],
        [149, 202, 109],
        [112, 191, 137],
        [89, 189, 67],
        [69, 190, 151],
      ].map(([x, y, angle]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${angle})`}>
          <path
            d="M0 0Q-18-12 0-44Q18-19 0 0Z"
            fill="currentColor"
            fillOpacity=".18"
          />
          <path
            d="M0 0Q3-23 0-44M1-11l-6-10m6 3 5-9M1-24l-5-6"
            strokeWidth=".85"
          />
        </g>
      ))}
    </svg>
  );
}

function Office() {
  return (
    <div className="office">
      <picture>
        <source media="(max-width: 767px)" srcSet="/jurnal/kantor-768.webp" />
        <Image
          unoptimized
          width={1535}
          height={1181}
          src="/jurnal/fasad.webp"
          alt="Kantor Desa Lumpatan dan bendera Merah Putih"
          loading="eager"
          fetchPriority="high"
        />
      </picture>
      <span className="lights" aria-hidden="true" />
      <span className="dawn-flag" aria-hidden="true" />
    </div>
  );
}

export function ArchitecturalCover() {
  return (
    <section className="dawn" id="beranda" aria-label="Desa Lumpatan">
      <div className="dawn-track" aria-hidden="true" />
      <DawnStage>
        <div className="dawn-sky" aria-hidden="true">
          <i />
          <i />
        </div>
        <div className="dawn-haze" aria-hidden="true" />
        <div className="dawn-type-window">
          <div className="dawn-heading">
            <p>
              <i /> Selamat Datang di <i />
            </p>
            <h1>Desa Lumpatan</h1>
            <span>Kecamatan Sekayu · Kabupaten Musi Banyuasin</span>
          </div>
        </div>
        <div className="ridge ridge-far" aria-hidden="true" />
        <div className="ridge ridge-near" aria-hidden="true" />
        <div className="dawn-earth">
          <Office />
        </div>
        <div className="dawn-foreground" aria-hidden="true">
          <Branch />
          <Branch />
        </div>
        <div className="dawn-caption container">
          <span>
            <Icon name="location" mono size={21} /> Sekayu, Musi Banyuasin
          </span>
          <a href="#pengantar">
            <Icon name="down" size={18} mono /> Gulir untuk menjelajah
          </a>
          <span className="sun-dial" aria-hidden="true">
            <Icon name="moon" size={22} mono />
            <i />
            <Icon name="sun" size={22} mono />
          </span>
        </div>
      </DawnStage>
    </section>
  );
}
