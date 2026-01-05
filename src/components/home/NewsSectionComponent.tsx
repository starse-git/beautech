import React from 'react'
import Link from 'next/link';
import TitleEngJPComponent from '../common/TitleEngJPComponent';
import { News } from '@/types/news';

const NewsSectionComponent = () => {
  const newsData: News[] = [
    {
      id: 1,
      title: "本社:東京都中央区築地に移転、PL保険(生産物賠償責任保険)に加入",
      content: "本社:東京都中央区築地に移転、PL保険(生産物賠償責任保険)に加入",
      date: "2025/09/01",
      isImportant: true,
    },
    {
      id: 2,
      title: "中小企業庁が主催する「第12回事業再構築補助金」に勤怠管理システム Smile勤怠の構築が採択された、化粧品事業も順調に立上った為、BEAUTECH株式会社に社名変更",
      content: "中小企業庁が主催する「第12回事業再構築補助金」に勤怠管理システム Smile勤怠の構築が採択された、化粧品事業も順調に立上った為、BEAUTECH株式会社に社名変更",
      date: "2025/04/01",
      isImportant: true,
    },
    {
      id: 3,
      title: "サプリメントECサイトの受託開発をきっかけに、化粧品販売並びに自社サイトでの展開を開始した。",
      content: "サプリメントECサイトの受託開発をきっかけに、化粧品販売並びに自社サイトでの展開を開始した。",
      date: "2024/08/01",
      isImportant: true,
    },
    {
      id: 4,
      title: "代表取締役に西村茂夫が就任",
      content: "代表取締役に西村茂夫が就任しました。",
      date: "2024/01/01",
      isImportant: true,
    },
    {
      id: 5,
      title: "プライバシーマーク　第22000-459（01）号　を取得しました。",
      content:
        "プライバシーマーク　第22000-459（01）号　を取得しました。",
      date: "2023/11/08",
      isImportant: true,
    },
    {
      id: 6,
      title: "労働者派遣事業許可番号（派13-316918） 、有料職業紹介事業許可番号（13-ユ-315806）を取得しました。",
      content: "労働者派遣事業許可番号（派13-316918） 、有料職業紹介事業許可番号（13-ユ-315806）を取得しました。",
      date: "2023/10/01",
      isImportant: false,
    },
    {
      id: 7,
      title: "ホームページを公開しました。",
      content: "ホームページを公開しました。",
      date: "2023/06/10",
      isImportant: false,
    },
    {
      id: 8,
      title: "資本金を2,000万円に増資しました。",
      content: "資本金を2,000万円に増資しました。",
      date: "2023/06/06",
      isImportant: false,
    },
    {
      id: 9,
      title: "事務所を八丁堀に移動しました。",
      content: "事務所を八丁堀に移動しました。",
      date: "2023/02/01",
      isImportant: false,
    },
    {
      id: 10,
      title: "会社を設立しました。",
      content: "会社を設立しました。",
      date: "2018/08/01",
      isImportant: false,
    },
  ];
  return (
    <div className="bg-[#dce5ea] py-16 md:py-32">
      <div className="container mx-auto">
        <TitleEngJPComponent titleEn1="" titleJp="ビューテックからのお知らせ">
          <span className="text-pinkBrand">N</span>EWS
        </TitleEngJPComponent>
        <div className="my-6 md:my-12">
          <ul className="gap-4 md:gap-6">
            {newsData.map((news) => (
              <li
                key={news.id}
                className="flex flex-col md:flex-row items-start justify-between text-base md:text-2xl py-4 md:py-3 border-t border-dashed border-[#c5cecd] last:border-b"
              >
                <p className="w-full md:w-[160px] text-[#666666] md:px-4">
                  {news.date}
                </p>
                <p className="w-full md:w-[calc(100%-160px)] cursor-pointer hover:underline text-[#333333] md:pr-4">
                  {news.title}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div className="max-w-[200px] ml-auto">
          <Link href="/news" className="relative flex items-center justify-center h-full px-10 text-pinkBrand font-bold hover:underline">
            VIEW MORE
            <span className="absolute right-0 top-1/2 w-[45px] h-[1px] bg-[#666] -translate-y-1/2" />
            <span className="absolute right-0 top-1/2 w-[1px] h-[10px] bg-[#666] rotate-[-45deg] -translate-x-[2px] -translate-y-[8px]" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NewsSectionComponent;