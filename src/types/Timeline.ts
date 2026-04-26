// src/types/Timeline.ts

// Interface for a single event in the timeline
export interface TimelineEvent {
    id: string;
    title: string;
    description?: string;
    startDate: Date;
    endDate: Date;
}

// Interface for a collection of timeline events
export interface Timeline {
    events: TimelineEvent[];
    title: string;
    description?: string;
}

// Interface for timeline options
export interface TimelineOptions {
    showLabels: boolean;
    zoomable: boolean;
    layout: 'horizontal' | 'vertical';
}