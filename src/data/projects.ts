import phoenixImage from '../assets/projects/phoenix-plastowares.svg'
import danceSchoolImage from '../assets/projects/dance-school.svg'
import eventManagementImage from '../assets/projects/event-management.svg'
import fawnixAttendanceImage from '../assets/projects/fawnix-attendance.svg'
import crmMetaWhatsappImage from '../assets/projects/crm-meta-whatsapp.svg'
import aiMomImage from '../assets/projects/ai-mom-illustration.svg'
import type { Project } from '../types/project'

export const projects: Project[] = [
  {
    title: 'Phoenix Plastowares Baby Products Website',
    summary:
      'A baby products website focused on clear catalog presentation, brand trust, and a smooth customer browsing experience.',
    stack: ['React', 'TypeScript', 'Catalog', 'UI'],
    impact:
      'Built to make product discovery easier and give the brand a cleaner digital presence.',
    image: phoenixImage,
  },
  {
    title: 'Dance School Booking System',
    summary:
      'A class booking system designed for student registrations, slot management, and simpler admin coordination.',
    stack: ['React', 'Spring Boot', 'Booking', 'PostgreSQL'],
    impact:
      'Reduced manual scheduling work and made enrollment easier for both staff and students.',
    image: danceSchoolImage,
  },
  {
    title: 'Event Management Web Application',
    summary:
      'A web application for planning and managing events with structured workflows for registrations and coordination.',
    stack: ['React', 'TypeScript', 'Management', 'Web App'],
    impact:
      'Centralized event operations into one more organized execution flow.',
    image: eventManagementImage,
  },
  {
    title: 'Fawnix Attendance System',
    summary:
      'An attendance platform built for workforce tracking, check-ins, and daily visibility into employee presence.',
    stack: ['React', 'Spring Boot', 'Attendance', 'PostgreSQL'],
    impact:
      'Improved attendance accuracy and gave teams more reliable operational reporting.',
    image: fawnixAttendanceImage,
  },
  {
    title: 'CRM with Meta and WhatsApp Integration',
    summary:
      'A CRM workflow system with Meta integration and WhatsApp integration for lead capture, follow-ups, and customer communication.',
    stack: ['CRM', 'Meta', 'WhatsApp', 'Automation'],
    impact:
      'Streamlined lead handling and connected messaging channels directly into the sales workflow.',
    image: crmMetaWhatsappImage,
  },
  {
    title: 'AI-Based MOM',
    summary:
      'An AI-powered MOM solution that turns conversations into meeting notes, action items, and structured follow-up.',
    stack: ['AI', 'Python', 'TypeScript', 'Summaries'],
    impact:
      'Reduced meeting overhead and made decisions easier to track after discussions.',
    image: aiMomImage,
  },
]
