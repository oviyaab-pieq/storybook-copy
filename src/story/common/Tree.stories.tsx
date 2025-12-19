import React, { useState, useMemo } from 'react';
// import { Plus, Trash2 } from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react';
import { TreeNodeData, TreeProps } from '../../components/common/Tree';
import { Badge, Tree, Button, Card } from '../../components/common';
import PieChart from '../../components/common/PieChart';
import type { PieChartData } from '../../components/common/PieChart';

// Sample tree data
const sampleTreeData: TreeNodeData[] = [
  {
    key: '0',
    label: 'Documents',
    icon: 'pi pi-folder',
    children: [
      {
        key: '0-0',
        label: 'Work',
        icon: 'pi pi-folder',
        children: [
          { key: '0-0-0', label: 'Project A.docx', icon: 'pi pi-file', leaf: true },
          { key: '0-0-1', label: 'Project B.pdf', icon: 'pi pi-file', leaf: true },
          { key: '0-0-2', label: 'Meeting Notes.txt', icon: 'pi pi-file', leaf: true },
        ],
      },
      {
        key: '0-1',
        label: 'Personal',
        icon: 'pi pi-folder',
        children: [
          { key: '0-1-0', label: 'Resume.pdf', icon: 'pi pi-file', leaf: true },
          { key: '0-1-1', label: 'Photos', icon: 'pi pi-folder', children: [
            { key: '0-1-1-0', label: 'Vacation.jpg', icon: 'pi pi-image', leaf: true },
            { key: '0-1-1-1', label: 'Family.png', icon: 'pi pi-image', leaf: true },
          ]},
        ],
      },
    ],
  },
  {
    key: '1',
    label: 'Applications',
    icon: 'pi pi-desktop',
    children: [
      { key: '1-0', label: 'VS Code', icon: 'pi pi-code', leaf: true },
      { key: '1-1', label: 'Chrome', icon: 'pi pi-globe', leaf: true },
      { key: '1-2', label: 'Figma', icon: 'pi pi-palette', leaf: true },
    ],
  },
  {
    key: '2',
    label: 'System',
    icon: 'pi pi-cog',
    children: [
      { key: '2-0', label: 'Settings', icon: 'pi pi-cog', leaf: true },
      { key: '2-1', label: 'Logs', icon: 'pi pi-file', leaf: true },
    ],
  },
];

// Commission Structure tree data (matching the image) - Expanded with many nodes for scrolling test
const commissionTreeData: TreeNodeData[] = [
  {
    key: '0',
    label: 'Blue Cross Blue Shield',
    icon: 'pi pi-folder',
    children: [
      {
        key: '0-0',
        label: 'Family Health Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '0-0-0', label: 'Florida', icon: 'pi pi-map-marker', leaf: true },
          { key: '0-0-1', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
          { key: '0-0-2', label: 'California', icon: 'pi pi-map-marker', leaf: true },
          { key: '0-0-3', label: 'New York', icon: 'pi pi-map-marker', leaf: true },
          { key: '0-0-4', label: 'Illinois', icon: 'pi pi-map-marker', leaf: true },
          { key: '0-0-5', label: 'Pennsylvania', icon: 'pi pi-map-marker', leaf: true },
          { key: '0-0-6', label: 'Ohio', icon: 'pi pi-map-marker', leaf: true },
          { key: '0-0-7', label: 'Georgia', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
      {
        key: '0-1',
        label: 'Medicare Advantage',
        icon: 'pi pi-folder',
        children: [
          { key: '0-1-0', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
          { key: '0-1-1', label: 'Arizona', icon: 'pi pi-map-marker', leaf: true },
          { key: '0-1-2', label: 'Nevada', icon: 'pi pi-map-marker', leaf: true },
          { key: '0-1-3', label: 'North Carolina', icon: 'pi pi-map-marker', leaf: true },
          { key: '0-1-4', label: 'Michigan', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
      {
        key: '0-2',
        label: 'Individual Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '0-2-0', label: 'California', icon: 'pi pi-map-marker', leaf: true },
          { key: '0-2-1', label: 'New York', icon: 'pi pi-map-marker', leaf: true },
          { key: '0-2-2', label: 'Florida', icon: 'pi pi-map-marker', leaf: true },
          { key: '0-2-3', label: 'Washington', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
      {
        key: '0-3',
        label: 'Small Business Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '0-3-0', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
          { key: '0-3-1', label: 'Florida', icon: 'pi pi-map-marker', leaf: true },
          { key: '0-3-2', label: 'California', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
    ],
  },
  {
    key: '1',
    label: 'Aetna',
    icon: 'pi pi-folder',
    children: [
      {
        key: '1-0',
        label: 'Individual Health Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '1-0-0', label: 'California', icon: 'pi pi-map-marker', leaf: true },
          { key: '1-0-1', label: 'Florida', icon: 'pi pi-map-marker', leaf: true },
          { key: '1-0-2', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
          { key: '1-0-3', label: 'New York', icon: 'pi pi-map-marker', leaf: true },
          { key: '1-0-4', label: 'Illinois', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
      {
        key: '1-1',
        label: 'Employer Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '1-1-0', label: 'California', icon: 'pi pi-map-marker', leaf: true },
          { key: '1-1-1', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
          { key: '1-1-2', label: 'New York', icon: 'pi pi-map-marker', leaf: true },
          { key: '1-1-3', label: 'Florida', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
      {
        key: '1-2',
        label: 'Medicare Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '1-2-0', label: 'Arizona', icon: 'pi pi-map-marker', leaf: true },
          { key: '1-2-1', label: 'Florida', icon: 'pi pi-map-marker', leaf: true },
          { key: '1-2-2', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
    ],
  },
  {
    key: '2',
    label: 'UnitedHealthcare',
    icon: 'pi pi-folder',
    children: [
      {
        key: '2-0',
        label: 'Individual & Family Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '2-0-0', label: 'California', icon: 'pi pi-map-marker', leaf: true },
          { key: '2-0-1', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
          { key: '2-0-2', label: 'Florida', icon: 'pi pi-map-marker', leaf: true },
          { key: '2-0-3', label: 'New York', icon: 'pi pi-map-marker', leaf: true },
          { key: '2-0-4', label: 'Illinois', icon: 'pi pi-map-marker', leaf: true },
          { key: '2-0-5', label: 'Pennsylvania', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
      {
        key: '2-1',
        label: 'Medicare Advantage',
        icon: 'pi pi-folder',
        children: [
          { key: '2-1-0', label: 'Arizona', icon: 'pi pi-map-marker', leaf: true },
          { key: '2-1-1', label: 'Florida', icon: 'pi pi-map-marker', leaf: true },
          { key: '2-1-2', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
          { key: '2-1-3', label: 'California', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
      {
        key: '2-2',
        label: 'Employer Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '2-2-0', label: 'California', icon: 'pi pi-map-marker', leaf: true },
          { key: '2-2-1', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
          { key: '2-2-2', label: 'New York', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
    ],
  },
  {
    key: '3',
    label: 'Cigna',
    icon: 'pi pi-folder',
    children: [
      {
        key: '3-0',
        label: 'Individual Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '3-0-0', label: 'Arizona', icon: 'pi pi-map-marker', leaf: true },
          { key: '3-0-1', label: 'Florida', icon: 'pi pi-map-marker', leaf: true },
          { key: '3-0-2', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
          { key: '3-0-3', label: 'North Carolina', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
      {
        key: '3-1',
        label: 'Employer Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '3-1-0', label: 'California', icon: 'pi pi-map-marker', leaf: true },
          { key: '3-1-1', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
          { key: '3-1-2', label: 'New York', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
    ],
  },
  {
    key: '4',
    label: 'Humana',
    icon: 'pi pi-folder',
    children: [
      {
        key: '4-0',
        label: 'Medicare Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '4-0-0', label: 'Florida', icon: 'pi pi-map-marker', leaf: true },
          { key: '4-0-1', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
          { key: '4-0-2', label: 'Kentucky', icon: 'pi pi-map-marker', leaf: true },
          { key: '4-0-3', label: 'Tennessee', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
      {
        key: '4-1',
        label: 'Individual Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '4-1-0', label: 'Florida', icon: 'pi pi-map-marker', leaf: true },
          { key: '4-1-1', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
          { key: '4-1-2', label: 'Georgia', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
    ],
  },
  {
    key: '5',
    label: 'Kaiser Permanente',
    icon: 'pi pi-folder',
    children: [
      {
        key: '5-0',
        label: 'Individual & Family Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '5-0-0', label: 'California', icon: 'pi pi-map-marker', leaf: true },
          { key: '5-0-1', label: 'Colorado', icon: 'pi pi-map-marker', leaf: true },
          { key: '5-0-2', label: 'Georgia', icon: 'pi pi-map-marker', leaf: true },
          { key: '5-0-3', label: 'Hawaii', icon: 'pi pi-map-marker', leaf: true },
          { key: '5-0-4', label: 'Maryland', icon: 'pi pi-map-marker', leaf: true },
          { key: '5-0-5', label: 'Oregon', icon: 'pi pi-map-marker', leaf: true },
          { key: '5-0-6', label: 'Virginia', icon: 'pi pi-map-marker', leaf: true },
          { key: '5-0-7', label: 'Washington', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
      {
        key: '5-1',
        label: 'Medicare Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '5-1-0', label: 'California', icon: 'pi pi-map-marker', leaf: true },
          { key: '5-1-1', label: 'Colorado', icon: 'pi pi-map-marker', leaf: true },
          { key: '5-1-2', label: 'Oregon', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
    ],
  },
  {
    key: '6',
    label: 'Anthem',
    icon: 'pi pi-folder',
    children: [
      {
        key: '6-0',
        label: 'Individual Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '6-0-0', label: 'California', icon: 'pi pi-map-marker', leaf: true },
          { key: '6-0-1', label: 'Colorado', icon: 'pi pi-map-marker', leaf: true },
          { key: '6-0-2', label: 'Connecticut', icon: 'pi pi-map-marker', leaf: true },
          { key: '6-0-3', label: 'Georgia', icon: 'pi pi-map-marker', leaf: true },
          { key: '6-0-4', label: 'Indiana', icon: 'pi pi-map-marker', leaf: true },
          { key: '6-0-5', label: 'Kentucky', icon: 'pi pi-map-marker', leaf: true },
          { key: '6-0-6', label: 'Maine', icon: 'pi pi-map-marker', leaf: true },
          { key: '6-0-7', label: 'Missouri', icon: 'pi pi-map-marker', leaf: true },
          { key: '6-0-8', label: 'Nevada', icon: 'pi pi-map-marker', leaf: true },
          { key: '6-0-9', label: 'New Hampshire', icon: 'pi pi-map-marker', leaf: true },
          { key: '6-0-10', label: 'New York', icon: 'pi pi-map-marker', leaf: true },
          { key: '6-0-11', label: 'Ohio', icon: 'pi pi-map-marker', leaf: true },
          { key: '6-0-12', label: 'Virginia', icon: 'pi pi-map-marker', leaf: true },
          { key: '6-0-13', label: 'Wisconsin', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
      {
        key: '6-1',
        label: 'Employer Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '6-1-0', label: 'California', icon: 'pi pi-map-marker', leaf: true },
          { key: '6-1-1', label: 'Georgia', icon: 'pi pi-map-marker', leaf: true },
          { key: '6-1-2', label: 'Indiana', icon: 'pi pi-map-marker', leaf: true },
          { key: '6-1-3', label: 'Kentucky', icon: 'pi pi-map-marker', leaf: true },
          { key: '6-1-4', label: 'Missouri', icon: 'pi pi-map-marker', leaf: true },
          { key: '6-1-5', label: 'Nevada', icon: 'pi pi-map-marker', leaf: true },
          { key: '6-1-6', label: 'New York', icon: 'pi pi-map-marker', leaf: true },
          { key: '6-1-7', label: 'Ohio', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
    ],
  },
  {
    key: '7',
    label: 'Molina Healthcare',
    icon: 'pi pi-folder',
    children: [
      {
        key: '7-0',
        label: 'Medicaid Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '7-0-0', label: 'California', icon: 'pi pi-map-marker', leaf: true },
          { key: '7-0-1', label: 'Florida', icon: 'pi pi-map-marker', leaf: true },
          { key: '7-0-2', label: 'Illinois', icon: 'pi pi-map-marker', leaf: true },
          { key: '7-0-3', label: 'Michigan', icon: 'pi pi-map-marker', leaf: true },
          { key: '7-0-4', label: 'New Mexico', icon: 'pi pi-map-marker', leaf: true },
          { key: '7-0-5', label: 'New York', icon: 'pi pi-map-marker', leaf: true },
          { key: '7-0-6', label: 'Ohio', icon: 'pi pi-map-marker', leaf: true },
          { key: '7-0-7', label: 'South Carolina', icon: 'pi pi-map-marker', leaf: true },
          { key: '7-0-8', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
          { key: '7-0-9', label: 'Utah', icon: 'pi pi-map-marker', leaf: true },
          { key: '7-0-10', label: 'Washington', icon: 'pi pi-map-marker', leaf: true },
          { key: '7-0-11', label: 'Wisconsin', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
      {
        key: '7-1',
        label: 'Medicare Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '7-1-0', label: 'California', icon: 'pi pi-map-marker', leaf: true },
          { key: '7-1-1', label: 'Florida', icon: 'pi pi-map-marker', leaf: true },
          { key: '7-1-2', label: 'Illinois', icon: 'pi pi-map-marker', leaf: true },
          { key: '7-1-3', label: 'Michigan', icon: 'pi pi-map-marker', leaf: true },
          { key: '7-1-4', label: 'Ohio', icon: 'pi pi-map-marker', leaf: true },
          { key: '7-1-5', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
    ],
  },
  {
    key: '8',
    label: 'Centene',
    icon: 'pi pi-folder',
    children: [
      {
        key: '8-0',
        label: 'Medicaid Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '8-0-0', label: 'Arizona', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-1', label: 'Arkansas', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-2', label: 'California', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-3', label: 'Colorado', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-4', label: 'Florida', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-5', label: 'Georgia', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-6', label: 'Illinois', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-7', label: 'Indiana', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-8', label: 'Kansas', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-9', label: 'Louisiana', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-10', label: 'Massachusetts', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-11', label: 'Michigan', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-12', label: 'Mississippi', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-13', label: 'Missouri', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-14', label: 'Nebraska', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-15', label: 'New Hampshire', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-16', label: 'New Mexico', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-17', label: 'New York', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-18', label: 'North Carolina', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-19', label: 'Ohio', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-20', label: 'Oregon', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-21', label: 'Pennsylvania', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-22', label: 'South Carolina', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-23', label: 'Tennessee', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-24', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-25', label: 'Washington', icon: 'pi pi-map-marker', leaf: true },
          { key: '8-0-26', label: 'Wisconsin', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
    ],
  },
  {
    key: '9',
    label: 'WellCare',
    icon: 'pi pi-folder',
    children: [
      {
        key: '9-0',
        label: 'Medicare Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '9-0-0', label: 'Arizona', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-0-1', label: 'Florida', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-0-2', label: 'Georgia', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-0-3', label: 'Illinois', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-0-4', label: 'Kentucky', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-0-5', label: 'Louisiana', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-0-6', label: 'Mississippi', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-0-7', label: 'Missouri', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-0-8', label: 'Nebraska', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-0-9', label: 'New York', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-0-10', label: 'North Carolina', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-0-11', label: 'South Carolina', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-0-12', label: 'Tennessee', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-0-13', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
      {
        key: '9-1',
        label: 'Medicaid Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '9-1-0', label: 'Arizona', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-1-1', label: 'Florida', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-1-2', label: 'Georgia', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-1-3', label: 'Illinois', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-1-4', label: 'Kentucky', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-1-5', label: 'Mississippi', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-1-6', label: 'Nebraska', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-1-7', label: 'New York', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-1-8', label: 'South Carolina', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-1-9', label: 'Tennessee', icon: 'pi pi-map-marker', leaf: true },
          { key: '9-1-10', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
    ],
  },
  {
    key: '10',
    label: 'Oscar Health',
    icon: 'pi pi-folder',
    children: [
      {
        key: '10-0',
        label: 'Individual & Family Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '10-0-0', label: 'California', icon: 'pi pi-map-marker', leaf: true },
          { key: '10-0-1', label: 'Florida', icon: 'pi pi-map-marker', leaf: true },
          { key: '10-0-2', label: 'Georgia', icon: 'pi pi-map-marker', leaf: true },
          { key: '10-0-3', label: 'Illinois', icon: 'pi pi-map-marker', leaf: true },
          { key: '10-0-4', label: 'Michigan', icon: 'pi pi-map-marker', leaf: true },
          { key: '10-0-5', label: 'New Jersey', icon: 'pi pi-map-marker', leaf: true },
          { key: '10-0-6', label: 'New York', icon: 'pi pi-map-marker', leaf: true },
          { key: '10-0-7', label: 'Ohio', icon: 'pi pi-map-marker', leaf: true },
          { key: '10-0-8', label: 'Pennsylvania', icon: 'pi pi-map-marker', leaf: true },
          { key: '10-0-9', label: 'Tennessee', icon: 'pi pi-map-marker', leaf: true },
          { key: '10-0-10', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
      {
        key: '10-1',
        label: 'Small Business Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '10-1-0', label: 'California', icon: 'pi pi-map-marker', leaf: true },
          { key: '10-1-1', label: 'Florida', icon: 'pi pi-map-marker', leaf: true },
          { key: '10-1-2', label: 'New York', icon: 'pi pi-map-marker', leaf: true },
          { key: '10-1-3', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
    ],
  },
  {
    key: '11',
    label: 'Ambetter',
    icon: 'pi pi-folder',
    children: [
      {
        key: '11-0',
        label: 'Marketplace Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '11-0-0', label: 'Arkansas', icon: 'pi pi-map-marker', leaf: true },
          { key: '11-0-1', label: 'Florida', icon: 'pi pi-map-marker', leaf: true },
          { key: '11-0-2', label: 'Georgia', icon: 'pi pi-map-marker', leaf: true },
          { key: '11-0-3', label: 'Illinois', icon: 'pi pi-map-marker', leaf: true },
          { key: '11-0-4', label: 'Indiana', icon: 'pi pi-map-marker', leaf: true },
          { key: '11-0-5', label: 'Kansas', icon: 'pi pi-map-marker', leaf: true },
          { key: '11-0-6', label: 'Kentucky', icon: 'pi pi-map-marker', leaf: true },
          { key: '11-0-7', label: 'Louisiana', icon: 'pi pi-map-marker', leaf: true },
          { key: '11-0-8', label: 'Mississippi', icon: 'pi pi-map-marker', leaf: true },
          { key: '11-0-9', label: 'Missouri', icon: 'pi pi-map-marker', leaf: true },
          { key: '11-0-10', label: 'Nevada', icon: 'pi pi-map-marker', leaf: true },
          { key: '11-0-11', label: 'New Jersey', icon: 'pi pi-map-marker', leaf: true },
          { key: '11-0-12', label: 'North Carolina', icon: 'pi pi-map-marker', leaf: true },
          { key: '11-0-13', label: 'Ohio', icon: 'pi pi-map-marker', leaf: true },
          { key: '11-0-14', label: 'South Carolina', icon: 'pi pi-map-marker', leaf: true },
          { key: '11-0-15', label: 'Tennessee', icon: 'pi pi-map-marker', leaf: true },
          { key: '11-0-16', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
          { key: '11-0-17', label: 'Washington', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
    ],
  },
  {
    key: '12',
    label: 'Bright Health',
    icon: 'pi pi-folder',
    children: [
      {
        key: '12-0',
        label: 'Individual Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '12-0-0', label: 'Arizona', icon: 'pi pi-map-marker', leaf: true },
          { key: '12-0-1', label: 'Colorado', icon: 'pi pi-map-marker', leaf: true },
          { key: '12-0-2', label: 'Florida', icon: 'pi pi-map-marker', leaf: true },
          { key: '12-0-3', label: 'Georgia', icon: 'pi pi-map-marker', leaf: true },
          { key: '12-0-4', label: 'Nebraska', icon: 'pi pi-map-marker', leaf: true },
          { key: '12-0-5', label: 'North Carolina', icon: 'pi pi-map-marker', leaf: true },
          { key: '12-0-6', label: 'Tennessee', icon: 'pi pi-map-marker', leaf: true },
          { key: '12-0-7', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
      {
        key: '12-1',
        label: 'Medicare Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '12-1-0', label: 'Arizona', icon: 'pi pi-map-marker', leaf: true },
          { key: '12-1-1', label: 'Colorado', icon: 'pi pi-map-marker', leaf: true },
          { key: '12-1-2', label: 'Florida', icon: 'pi pi-map-marker', leaf: true },
          { key: '12-1-3', label: 'Georgia', icon: 'pi pi-map-marker', leaf: true },
          { key: '12-1-4', label: 'Nebraska', icon: 'pi pi-map-marker', leaf: true },
          { key: '12-1-5', label: 'North Carolina', icon: 'pi pi-map-marker', leaf: true },
          { key: '12-1-6', label: 'Tennessee', icon: 'pi pi-map-marker', leaf: true },
          { key: '12-1-7', label: 'Texas', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
    ],
  },
  {
    key: '13',
    label: 'Health Net',
    icon: 'pi pi-folder',
    children: [
      {
        key: '13-0',
        label: 'Individual Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '13-0-0', label: 'Arizona', icon: 'pi pi-map-marker', leaf: true },
          { key: '13-0-1', label: 'California', icon: 'pi pi-map-marker', leaf: true },
          { key: '13-0-2', label: 'Oregon', icon: 'pi pi-map-marker', leaf: true },
          { key: '13-0-3', label: 'Washington', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
      {
        key: '13-1',
        label: 'Medicare Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '13-1-0', label: 'Arizona', icon: 'pi pi-map-marker', leaf: true },
          { key: '13-1-1', label: 'California', icon: 'pi pi-map-marker', leaf: true },
          { key: '13-1-2', label: 'Oregon', icon: 'pi pi-map-marker', leaf: true },
          { key: '13-1-3', label: 'Washington', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
      {
        key: '13-2',
        label: 'Employer Plans',
        icon: 'pi pi-folder',
        children: [
          { key: '13-2-0', label: 'Arizona', icon: 'pi pi-map-marker', leaf: true },
          { key: '13-2-1', label: 'California', icon: 'pi pi-map-marker', leaf: true },
          { key: '13-2-2', label: 'Oregon', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
    ],
  },
  {
    key: '14',
    label: 'Medicaid Managed Care',
    icon: 'pi pi-folder',
    children: [
      {
        key: '14-0',
        label: 'State Programs',
        icon: 'pi pi-folder',
        children: [
          { key: '14-0-0', label: 'Alabama', icon: 'pi pi-map-marker', leaf: true },
          { key: '14-0-1', label: 'Alaska', icon: 'pi pi-map-marker', leaf: true },
          { key: '14-0-2', label: 'Arizona', icon: 'pi pi-map-marker', leaf: true },
          { key: '14-0-3', label: 'Arkansas', icon: 'pi pi-map-marker', leaf: true },
          { key: '14-0-4', label: 'Connecticut', icon: 'pi pi-map-marker', leaf: true },
          { key: '14-0-5', label: 'Delaware', icon: 'pi pi-map-marker', leaf: true },
          { key: '14-0-6', label: 'Hawaii', icon: 'pi pi-map-marker', leaf: true },
          { key: '14-0-7', label: 'Idaho', icon: 'pi pi-map-marker', leaf: true },
          { key: '14-0-8', label: 'Iowa', icon: 'pi pi-map-marker', leaf: true },
          { key: '14-0-9', label: 'Maine', icon: 'pi pi-map-marker', leaf: true },
          { key: '14-0-10', label: 'Montana', icon: 'pi pi-map-marker', leaf: true },
          { key: '14-0-11', label: 'North Dakota', icon: 'pi pi-map-marker', leaf: true },
          { key: '14-0-12', label: 'Oklahoma', icon: 'pi pi-map-marker', leaf: true },
          { key: '14-0-13', label: 'Rhode Island', icon: 'pi pi-map-marker', leaf: true },
          { key: '14-0-14', label: 'South Dakota', icon: 'pi pi-map-marker', leaf: true },
          { key: '14-0-15', label: 'Vermont', icon: 'pi pi-map-marker', leaf: true },
          { key: '14-0-16', label: 'West Virginia', icon: 'pi pi-map-marker', leaf: true },
          { key: '14-0-17', label: 'Wyoming', icon: 'pi pi-map-marker', leaf: true },
        ],
      },
    ],
  },
];

// Helper function to get all node keys recursively
const getAllKeys = (nodes: TreeNodeData[]): string[] => {
  const keys: string[] = [];
  const traverse = (nodeList: TreeNodeData[]) => {
    nodeList.forEach(node => {
      keys.push(node.key);
      if (node.children && node.children.length > 0) {
        traverse(node.children);
      }
    });
  };
  traverse(nodes);
  return keys;
};

/**
 * Computes initial expanded keys for a tree structure.
 * Can expand nodes up to a certain depth or expand specific keys.
 * 
 * @param nodes - Tree nodes to process
 * @param options - Configuration options
 * @param options.maxDepth - Maximum depth to expand (0 = root only, 1 = root + first level, etc.)
 * @param options.specificKeys - Specific keys to expand (takes precedence over maxDepth)
 * @returns Object with expanded keys
 */
const computeInitialExpandedKeys = (
  nodes: TreeNodeData[],
  options: { maxDepth?: number; specificKeys?: string[] } = {}
): { [key: string]: boolean } => {
  const { maxDepth = 2, specificKeys } = options;
  const expanded: { [key: string]: boolean } = {};

  if (specificKeys && specificKeys.length > 0) {
    // If specific keys are provided, use those
    specificKeys.forEach(key => {
      expanded[key] = true;
    });
    return expanded;
  }

  // Otherwise, expand up to maxDepth
  const traverse = (nodeList: TreeNodeData[], currentDepth: number = 0) => {
    nodeList.forEach(node => {
      if (currentDepth < maxDepth && node.children && node.children.length > 0) {
        expanded[node.key] = true;
        traverse(node.children, currentDepth + 1);
      }
    });
  };

  traverse(nodes);
  return expanded;
};

// Compute initial expanded keys dynamically for commission tree
// Expands first 2 levels: root (insurance companies) and their first-level children (plan types)
const initialExpandedKeys = computeInitialExpandedKeys(commissionTreeData, { maxDepth: 2 });

// large dataset story removed

const meta: Meta<typeof Tree> = {
  title: 'Components/Tree',
  component: Tree,
  parameters: {
    layout: 'padded',
    controls: {
      include: [
        'value',
        'selectionMode',
        'filter',
        'loading',
        'size',
      ],
    },
    docs: {
      description: {
        component: 'A comprehensive Tree component built on Prime React Tree with all features including selection, filtering, drag & drop, context menus, and more.',
      },
    },
  },
  argTypes: {
    value: {
      description: 'Array of tree nodes to display',
      control: { type: 'object' },
    },
    selectionMode: {
      description: 'Selection mode for tree nodes',
      control: { type: 'select' },
      options: [null, 'single', 'multiple', 'checkbox'],
    },
    size: {
      description: 'Visual size of the Tree',
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    // variant and size removed from controls
    filter: {
      description: 'Enable filtering functionality',
      control: { type: 'boolean' },
    },
    loading: {
      description: 'Show loading state',
      control: { type: 'boolean' },
    },
    // removed showActions: actions are rendered via nodeTemplate with Button
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Tree>;

// Commission Structure Tree with sidebar layout
const CommissionStructureComponent = (args: TreeProps) => {
  const [expandedKeys, setExpandedKeys] = useState<{ [key: string]: boolean }>(initialExpandedKeys);
  
  const allKeys = useMemo(() => {
    return getAllKeys(args.value || []);
  }, [args.value]);
  
  const handleExpandAll = () => {
    const allExpanded: { [key: string]: boolean } = {};
    allKeys.forEach(key => {
      allExpanded[key] = true;
    });
    setExpandedKeys(allExpanded);
  };
  
  const handleCollapseAll = () => {
    setExpandedKeys({});
  };
  
  return (
    <div className="flex gap-6 w-full" style={{ minHeight: '600px' }}>
      {/* Left Sidebar - Commission Structure */}
      <div className="flex flex-col bg-white border border-gray-200 rounded-lg overflow-hidden" style={{ width: '400px', height: '600px' }}>
        {/* Header */}
        <div className="px-4 py-3 border-b border-gray-200 bg-white">
          <h2 className="text-lg font-semibold text-gray-900">Commission Structure</h2>
        </div>
        
        {/* Action Buttons */}
        <div className="px-4 py-2 m-2 border-b border-gray-200 bg-white flex items-center gap-2">
          <Button
            dataTestId="expand-all-btn"
            onClick={handleExpandAll}
            variant="outline"
            className="text-sm"
          >
            Expand All
          </Button>
          <Button
            dataTestId="collapse-all-btn"
            onClick={handleCollapseAll}
            variant="outline"
            className="text-sm"
          >
            Collapse All
          </Button>
          <Button
            dataTestId="add-btn"
            onClick={() => {}}
            variant="outline"
            className="text-sm ml-auto"
          >
            <i className="pi pi-plus" />
          </Button>
        </div>
        
        {/* Tree Component */}
        <div className="flex-1 p-2" style={{ height: 'calc(600px - 120px)', overflow: 'hidden' }}>
          <Tree
            {...args}
            expandedKeys={expandedKeys}
            onToggle={(e) => setExpandedKeys(e.value)}
            filter={true}
            filterPlaceholder="Search"
            className="p-tree-scrollable"
            style={{ height: '100%' }}
          />
        </div>
      </div>
      
      {/* Right Panel - Overall Analysis */}
      <div className="flex-1 flex flex-col gap-6">
        {/* Top Cards Row */}
        <div className="grid grid-cols-2 gap-4">
          <Card
            dataTestId="terminal-nodes-card"
            title="Terminal Nodes"
            value="4"
            icon={<i className="pi pi-bullseye text-orange-500" />}
          />
          <Card
            dataTestId="with-rules-card"
            title="With Rules"
            value="4"
            icon={<i className="pi pi-users text-orange-500" />}
          />
        </div>
        
        {/* Commission Split Distribution Card */}
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Commission Split Distribution</h3>
          <p className="text-sm text-gray-600 mb-4">Average split percentages across commission rules.</p>
          
          {/* Commission split pie chart data */}
          {/* Note: Percentages are example values for demonstration purposes */}
          {(() => {
            const commissionSplitData: PieChartData[] = [
              { name: 'Sales Leader', value: 73.0, color: '#4B5563' },
              { name: 'Agency', value: 15.0, color: '#D1D5DB' },
              { name: 'Agent', value: 1.8, color: '#e06500' },
            ];
            
            return (
              <div style={{ height: '300px' }}>
                <PieChart
                  data={commissionSplitData}
                  dataTestId="commission-split-pie-chart"
                  variant="donut"
                  outerRadius="80%"
                  showLegend={true}
                  showTooltip={true}
                  labelPosition="none"
                  height={300}
                />
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
};

export const CommissionStructure: Story = {
  args: {
    value: commissionTreeData,
    dataTestId: 'commission-structure-tree',
    selectionMode: "single"
  },
  render: (args) => <CommissionStructureComponent {...args} />,
};

// Basic Tree - Simple usage example
export const Basic: Story = {
  args: {
    value: sampleTreeData,
    dataTestId: 'basic-tree',
    selectionMode: null,
  },
};







// Tree with Checkbox Selection
const CheckboxSelectionComponent = (args: TreeProps) => {
  const [selectedKeys, setSelectedKeys] = useState<{ [key: string]: boolean }>({});
  
  return (
    <div className="space-y-4">
      <Tree
        {...args}
        selectionKeys={selectedKeys}
        onSelectionChange={(e) => setSelectedKeys(e.value as { [key: string]: boolean })}
      />
      <div className="p-4 bg-gray-100 rounded">
        <p><strong>Selected Keys:</strong> {Object.keys(selectedKeys).join(', ') || 'None'}</p>
      </div>
    </div>
  );
};

export const CheckboxSelection: Story = {
  args: {
    value: sampleTreeData,
    selectionMode: 'checkbox',
    dataTestId: 'checkbox-selection-tree',
  },
  render: (args) => <CheckboxSelectionComponent {...args} />,
};

// Tree with Filtering
export const WithFilter: Story = {
  args: {
    value: sampleTreeData,
    filter: true,
    filterPlaceholder: 'Search tree nodes...',
    dataTestId: 'filtered-tree',
  },
};

// Tree with Custom Node Template
export const CustomNodeTemplate: Story = {
  args: {
    value: sampleTreeData,
    dataTestId: 'custom-node-tree',
    nodeTemplate: (node) => (
      <div className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded">
        {node.icon && <i className={node.icon} />}
        <span className="flex-1">{node.label}</span>
        {node.leaf && <Badge text="File" className="border-gray-300 text-gray-700" dataTestId="file-badge" />}
        {!node.leaf && <Badge text="Folder" className="border-gray-300 text-gray-700" dataTestId="folder-badge" />}
      </div>
    ),
  },
};



// Tree with Loading State
export const Loading: Story = {
  args: {
    value: sampleTreeData,
    loading: true,
    dataTestId: 'loading-tree',
  },
};
