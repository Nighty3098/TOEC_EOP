import type { Course } from "../types";
import { lecture01 } from "./lecture01";
import { lecture02 } from "./lecture02";
import { lecture03 } from "./lecture03";
import { lecture04 } from "./lecture04";
import { lecture05 } from "./lecture05";
import { lecture06 } from "./lecture06";
import { lecture07 } from "./lecture07";
import { lecture08 } from "./lecture08";
import { lecture09 } from "./lecture09";

export const course2: Course = {
  id: 2,
  title: "ТЭЦ · 2 курс",
  subtitle: "Временной и спектральный методы, двухполюсники и четырёхполюсники, нелинейные и активные цепи, автогенераторы, фильтры, корректоры",
  examTitle: "Экзамен по ТЭЦ · 2 курс",
  lectures: [lecture01, lecture02, lecture03, lecture04, lecture05, lecture06, lecture07, lecture08, lecture09],
};
