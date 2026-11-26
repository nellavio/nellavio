"use client";

import FullCalendar, {
  ButtonInfo,
  DayCellInfo,
  DayHeaderInfo,
  joinClassNames,
  ViewOptions,
} from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import interactionPlugin from "@fullcalendar/react/interaction";
import listPlugin from "@fullcalendar/react/list";
import deLocale from "@fullcalendar/react/locales/de";
import plLocale from "@fullcalendar/react/locales/pl";
import classicTheme from "@fullcalendar/react/themes/classic";
import timeGridPlugin from "@fullcalendar/react/timegrid";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useRef } from "react";

import { AddEventModal } from "./parts/AddEventModal";
import { RemoveEventModal } from "./parts/RemoveEventModal";
import { CalendarViewProps } from "./types";
import { useCalendar } from "./useCalendar";

const FULLCALENDAR_LOCALES = { de: deLocale, pl: plLocale } as const;

const HEADER_TOOLBAR_CLASS = "calendar-header-toolbar";

const DAY_ROW_EVENT_CLASS = "h-[1.7rem] pt-[0.1rem] pl-[0.2rem]";

const CALENDAR_BUTTONS = { today: { className: "calendar-today-button" } };

const CALENDAR_VIEWS: Record<string, ViewOptions> = {
  dayGrid: {
    dayCellTopInnerClass: "text-[1.5rem]",
    rowEventClass: DAY_ROW_EVENT_CLASS,
    listItemEventClass: DAY_ROW_EVENT_CLASS,
  },
  timeGrid: {
    rowEventClass: DAY_ROW_EVENT_CLASS,
    listItemEventClass: DAY_ROW_EVENT_CLASS,
    columnEventInnerClass: "text-primaryText",
    columnEventTitleClass: "whitespace-normal",
    dayHeaderInnerClass: "text-center",
    allDayDividerClass: "bg-calendarAllDayDividerBg",
  },
  timeGridDay: {
    titleFormat: { year: "numeric", month: "long" },
  },
  list: {
    listItemEventClass: "calendar-list-event",
    listItemEventTimeClass: "calendar-list-event-time",
  },
};

const getButtonClass = (info: ButtonInfo) =>
  joinClassNames(
    "border text-base focus-visible:outline-2 focus-visible:outline-offset-0",
    info.isIconOnly && "py-2.5",
    info.isSelected &&
      "bg-calendarButtonBg border-calendarButtonBorder hover:bg-calendarButtonBgHover hover:border-calendarButtonBorderHover",
  );

const getWeekDayHeaderContent = (locale: string) => (info: DayHeaderInfo) => (
  <span>
    <span className="max-md:block">
      {info.date.toLocaleDateString(locale, { weekday: "short" })}
    </span>{" "}
    <span className="max-md:block">
      {info.date.toLocaleDateString(locale, {
        month: "numeric",
        day: "numeric",
      })}
    </span>
  </span>
);

const getDayCellClass = (info: DayCellInfo) =>
  joinClassNames(
    "transition",
    info.isDisabled && "bg-calendarDayDisabledBg",
    info.isToday
      ? "hover:bg-calendarTodayBgHover"
      : "hover:bg-calendarDayBgHover",
  );

export const CalendarView = ({ calendarEvents }: CalendarViewProps) => {
  const t = useTranslations("calendar");

  const {
    currentEvents,
    handleEventClick,
    handleDateSelect,
    handleEventDrop,
    handleEventResize,
    modalOpen,
    handleConfirmAction,
    handleModalClose,
    currentAction,
    selectedEvent,
    addEventModalOpen,
    handleAddEventModalClose,
    handleAddEventModalConfirm,
    eventTitle,
    setEventTitle,
    eventStart,
    setEventStart,
    eventEnd,
    setEventEnd,
    addEventError,
    lastFocusedElementRef,
  } = useCalendar({ calendarEvents });

  const locale = useLocale();
  const calendarContainerRef = useRef<HTMLDivElement>(null);

  const calendarViews = useMemo(
    () => ({
      ...CALENDAR_VIEWS,
      timeGridWeek: {
        dayHeaderContent: getWeekDayHeaderContent(locale),
      },
    }),
    [locale],
  );

  /** FullCalendar renders its own <button> elements in the DOM.
   *  Safari skips native buttons without explicit tabIndex, so we patch them after mount. */
  useEffect(() => {
    const container = calendarContainerRef.current;
    if (!container) return;
    const buttons = container.querySelectorAll<HTMLButtonElement>(
      `.${HEADER_TOOLBAR_CLASS} button`,
    );
    buttons.forEach((btn) => {
      if (!btn.hasAttribute("tabindex")) {
        btn.setAttribute("tabindex", "0");
      }
    });
  });

  return (
    <div
      ref={calendarContainerRef}
      className="w-full h-full alternativeScrollbar"
    >
      <h1 className="sr-only">Calendar</h1>
      <FullCalendar
        plugins={[
          classicTheme,
          dayGridPlugin,
          interactionPlugin,
          listPlugin,
          timeGridPlugin,
        ]}
        initialView="dayGridMonth"
        fixedWeekCount={false}
        className="calendar gap-7"
        viewClass="calendar-view border-mainBorder"
        headerToolbarClass={HEADER_TOOLBAR_CLASS}
        toolbarSectionClass="calendar-toolbar-section"
        toolbarTitleClass="calendar-toolbar-title capitalize font-normal text-[1.75rem]"
        buttonClass={getButtonClass}
        buttons={CALENDAR_BUTTONS}
        dayHeaderInnerClass="font-bold 3xl:text-base"
        slotHeaderInnerClass="3xl:text-base"
        allDayHeaderInnerClass="3xl:text-base"
        eventTimeClass="3xl:text-[0.85rem]"
        eventTitleClass="3xl:text-[0.85rem]"
        dayCellClass={getDayCellClass}
        eventClass="focus-visible:outline-focusVisibleBorder focus-visible:outline-offset-0"
        listDayHeaderClass="calendar-list-day-header"
        noEventsClass="bg-calendarListNoEventsBg"
        views={calendarViews}
        events={currentEvents}
        eventClick={handleEventClick}
        selectable={true}
        weekends={false}
        showNonCurrentDates={false}
        select={handleDateSelect}
        editable={true}
        eventDrop={handleEventDrop}
        eventResize={handleEventResize}
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth,timeGridWeek,timeGridDay,listMonth",
        }}
        locale={
          FULLCALENDAR_LOCALES[locale as keyof typeof FULLCALENDAR_LOCALES] ??
          "en"
        }
      />
      {modalOpen && (
        <RemoveEventModal
          closeModal={handleModalClose}
          onConfirm={handleConfirmAction}
          loading={false}
          subtitle={`${t("deleteEventModalSubtitle")} ${
            currentAction === "delete" ? t("delete") : t("move")
          } ${t("theEvent")} '${selectedEvent ? selectedEvent.title : ""}'`}
          returnFocusRef={lastFocusedElementRef}
        />
      )}
      {addEventModalOpen && (
        <AddEventModal
          closeModal={handleAddEventModalClose}
          loading={false}
          title={eventTitle}
          startTime={eventStart}
          endTime={eventEnd}
          error={addEventError}
          onTitleChange={setEventTitle}
          onStartTimeChange={setEventStart}
          onEndTimeChange={setEventEnd}
          handleConfirmClick={handleAddEventModalConfirm}
          returnFocusRef={lastFocusedElementRef}
        />
      )}
    </div>
  );
};
