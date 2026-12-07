import Image from "next/image";
import ReservationForm from "@/components/ReservationForm";
import { money, shop, telHref } from "@/data/content";

const link = "underline-offset-8 hover:text-primary hover:underline";

export default function Home() {
  return (
    <>
      <header className="absolute inset-x-0 top-0 z-10">
        <div className="wrap grid grid-cols-[1fr_auto_1fr] items-center gap-3 border-b border-primary/30 py-6">
          <nav className="text-sm">
            <a className={link} href="#menu">Thực đơn</a>
          </nav>
          <a className="font-heading text-2xl whitespace-nowrap md:text-3xl" href="#top">{shop.name}</a>
          <a className="justify-self-end border border-primary px-3 py-2 text-sm whitespace-nowrap text-primary transition-colors hover:bg-primary hover:text-primary-foreground md:px-5" href="#reserve">Đặt bàn</a>
        </div>
      </header>

      <main id="top">
        <section className="relative flex min-h-svh items-end">
          <Image src={`${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/hero.jpg`} alt="Phòng ăn lúc chạng vạng, nắng vàng lọt qua cửa kính" fill preload sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-background from-5% via-background/55 to-background/60" />
          <div className="wrap relative pb-20 text-center md:pb-28">
            <h1 className="mx-auto max-w-[18ch] text-[clamp(2.5rem,6vw,5rem)] leading-[1.25]">Một buổi tối chậm&nbsp;rãi bên&nbsp;hiên</h1>
            <span className="mx-auto mt-8 block h-px w-16 bg-primary" aria-hidden="true" />
            <p className="mt-6 text-lg">{shop.kind}. Mở cửa {shop.open} đến {shop.close} mỗi ngày.</p>
          </div>
        </section>

        <section id="menu" className="section-y">
          <div className="wrap">
            <h2 className="text-center">Thực đơn</h2>
            <div className="mt-16 grid gap-20 md:mt-24 md:gap-32">
              {shop.menu.map(({ name, image, items }) => (
                <div key={name} className="grid items-center gap-10 md:grid-cols-2 md:gap-20 md:even:[&>img]:order-2">
                  <Image src={image.src} alt={image.alt} width={900} height={1125} sizes="(min-width: 768px) 520px, 100vw" className="aspect-4/5 w-full object-cover max-md:aspect-4/3" style={{ objectPosition: image.position }} />
                  <div>
                    <h3>{name}</h3>
                    <ul className="mt-6 divide-y">
                      {items.map((item) => (
                        <li key={item.name} className="flex items-baseline justify-between gap-5 py-5">
                          <div>
                            <p className="font-heading text-xl">{item.name}</p>
                            <p className="mt-1 text-sm text-muted-foreground">{item.note}</p>
                          </div>
                          <p className="font-heading text-lg whitespace-nowrap text-primary">{money(item.price)}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="reserve" className="grid border-t md:grid-cols-2">
          <div className="relative min-h-72">
            <Image src={`${process.env.NEXT_PUBLIC_DEMO_BASE || ""}/images/table.jpg`} alt="Bàn ăn cho hai người với ly vang trắng" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="section-y px-5 md:px-14 lg:px-20">
            <div className="mx-auto max-w-lg">
              <h2>Giữ bàn trước</h2>
              <p className="mt-4 text-muted-foreground">Quán gọi lại để xác nhận. Cần bàn ngay trong một giờ tới, hãy gọi trực tiếp.</p>
              <a className="mt-4 mb-10 inline-block font-heading text-3xl text-primary underline underline-offset-8" href={telHref}>{shop.phone}</a>
              <ReservationForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-14 text-center">
        <p className="font-heading text-4xl">{shop.name}</p>
        <p className="mt-4 px-5">{shop.address}</p>
        <p className="mt-1">{shop.open} – {shop.close}, cả tuần</p>
        <p className="mt-8 text-sm text-muted-foreground">© {new Date().getFullYear()} {shop.name}. Nội dung mẫu để demo.</p>
      </footer>
    </>
  );
}
