import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Steps from "@/components/Steps";
import { clinic } from "@/data/content";

export const metadata: Metadata = { title: "Giới thiệu", description: `Cách ${clinic.name} khám và điều trị răng hàm mặt.` };

const PRINCIPLES = [
  { title: "Giải thích trước", text: "Bạn được xem phim chụp và nghe bác sĩ nói rõ tình trạng bằng lời dễ hiểu." },
  { title: "Báo giá trước", text: "Kế hoạch điều trị kèm chi phí từng hạng mục, phát sinh thì trao đổi lại." },
  { title: "Bạn quyết định", text: "Nếu có nhiều phương án, bác sĩ nêu ưu và nhược để bạn chọn." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title={`Về ${clinic.name}`} lead="Phòng khám răng hàm mặt cho người lớn và trẻ em." />
      <div className="wrap section-y">
        <h2>Chúng tôi làm việc thế nào</h2>
        <ul className="mt-8 grid gap-8 md:grid-cols-3">
          {PRINCIPLES.map(({ title, text }) => (
            <li key={title} className="border-t-2 border-primary pt-4">
              <h3>{title}</h3>
              <p className="mt-1 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
      <Steps />
    </>
  );
}
