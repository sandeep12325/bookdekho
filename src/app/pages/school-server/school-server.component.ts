import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MaterialModules } from '../../shared/material/material.module';

interface Program {
  title: string;
  age: string;
  time: string;
  bgClass: string;
  icon: string;
  desc: string;
}

interface Feature {
  number: string;
  title: string;
  desc: string;
}

@Component({
  selector: 'app-school-server',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, ...MaterialModules],
  templateUrl: './school-server.component.html',
  styleUrl: './school-server.component.scss'
})
export class SchoolServerComponent {
  features: Feature[] = [
    {
      number: '01.',
      title: 'Creative Learning',
      desc: 'Nurturing curiosity through hands-on activities, arts, crafts, and interactive play.'
    },
    {
      number: '02.',
      title: 'Expert Mentors',
      desc: 'Highly qualified, warm-hearted educators dedicated to your child\'s growth.'
    },
    {
      number: '03.',
      title: 'Safe Environment',
      desc: 'A secure, modern campus equipped with top-tier safety measures and clean classrooms.'
    }
  ];

  programs: Program[] = [
    {
      title: 'Nursery Program',
      age: '1.5 - 3 Years',
      time: '8:30 AM - 12:00 PM',
      bgClass: 'program-card-yellow',
      icon: 'child_care',
      desc: 'Focuses on sensory play, speech development, basic motor skills, and social interaction.'
    },
    {
      title: 'Preschool Class',
      age: '3 - 4 Years',
      time: '8:30 AM - 1:30 PM',
      bgClass: 'program-card-pink',
      icon: 'palette',
      desc: 'Introduction to early literacy, numeracy, creative crafts, and emotional guidance.'
    },
    {
      title: 'Kindergarten',
      age: '4 - 6 Years',
      time: '8:30 AM - 2:30 PM',
      bgClass: 'program-card-teal',
      icon: 'menu_book',
      desc: 'Prepares kids for primary school with structured learning, science basics, and teamwork.'
    }
  ];

  faqs = [
    {
      question: 'What are your school operating hours?',
      answer: 'Our general school hours are from 8:30 AM to 2:30 PM, Monday through Friday. We also offer extended after-school daycare services until 6:00 PM.',
      open: false
    },
    {
      question: 'How do you ensure child safety and security?',
      answer: 'We have 24/7 CCTV surveillance, strictly secure gate control, verified staff, first-aid kits in all classrooms, and a dedicated school nurse on campus.',
      open: false
    },
    {
      question: 'What is the student-to-teacher ratio?',
      answer: 'We maintain low student-to-teacher ratios to ensure individual attention. Nursery ratio is 6:1, preschool is 10:1, and kindergarten is 12:1.',
      open: false
    }
  ];

  selectedProgramIndex = 0;
  additionalDaycare = false;
  lunchIncluded = true;

  toggleFaq(index: number): void {
    this.faqs[index].open = !this.faqs[index].open;
  }

  get calculatedFee(): number {
    let base = 250; // default base monthly tuition
    if (this.selectedProgramIndex === 1) base = 320;
    if (this.selectedProgramIndex === 2) base = 400;

    if (this.additionalDaycare) base += 120;
    if (this.lunchIncluded) base += 80;

    return base;
  }
}
