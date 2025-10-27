// __tests__/App.test.js
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from '../App';
import axios from 'axios';
import PortfolioEditor from '../components/PortfolioEditor';

import "@testing-library/jest-dom"

jest.mock('axios');

// Suppress alerts
beforeAll(() => {
  jest.spyOn(window, 'alert').mockImplementation(() => {});
});

const mockData = {
  aboutSection: 'About me section',
  projectsSection: 'Project section',
  contactSection: 'Contact section'
};


// Test 2: Loads data from backend
test('React_APIIntegration_TestingAndAPIDocumentation_LoadsInitialPortfolio', async () => {
  axios.get.mockResolvedValue({ data: mockData });
  render(<App />);
  await waitFor(() => {
    expect(screen.getByDisplayValue(mockData.aboutSection)).toBeInTheDocument();
  });
});

// Test 3: Edit aboutSection
test('React_BuildUIComponents_React_BuildUIComponents_EditAboutSection', async () => {
  axios.get.mockResolvedValue({ data: mockData });
  render(<App />);
  await waitFor(() => {
    const textarea = screen.getByPlaceholderText(/About Me/i);
    fireEvent.change(textarea, { target: { value: 'Updated about me' } });
    expect(textarea.value).toBe('Updated about me');
  });
});

// Test 4: Edit projectsSection
test('React_BuildUIComponents_EditProjectsSection', async () => {
  axios.get.mockResolvedValue({ data: mockData });
  render(<App />);
  await waitFor(() => {
    const textarea = screen.getByPlaceholderText(/Projects/i);
    fireEvent.change(textarea, { target: { value: 'Updated project' } });
    expect(textarea.value).toBe('Updated project');
  });
});

// Test 5: Edit contactSection
test('React_BuildUIComponents_EditContactSection', async () => {
  axios.get.mockResolvedValue({ data: mockData });
  render(<App />);
  await waitFor(() => {
    const textarea = screen.getByPlaceholderText(/Contact/i);
    fireEvent.change(textarea, { target: { value: 'Updated contact' } });
    expect(textarea.value).toBe('Updated contact');
  });
});



// Test 7: Live preview shows updated about section
test('React_BuildUIComponents_PreviewUpdatesAboutSection', async () => {
  axios.get.mockResolvedValue({ data: mockData });
  render(<App />);
  await waitFor(() => {
    const aboutInput = screen.getByPlaceholderText(/About Me/i);
    fireEvent.change(aboutInput, { target: { value: 'Live updated about' } });
    const preview = screen.getByText(/Live updated about/i);
    expect(preview).toBeInTheDocument();
  });
});

// Test 8: Live preview shows updated projects section
test('React_BuildUIComponents_PreviewUpdatesProjectsSection', async () => {
  axios.get.mockResolvedValue({ data: mockData });
  render(<App />);
  await waitFor(() => {
    const projectsInput = screen.getByPlaceholderText(/Projects/i);
    fireEvent.change(projectsInput, { target: { value: 'New Project X' } });
    const preview = screen.getByText(/New Project X/i);
    expect(preview).toBeInTheDocument();
  });
});

// Test 9: Live preview shows updated contact section
test('React_BuildUIComponents_PreviewUpdatesContactSection', async () => {
  axios.get.mockResolvedValue({ data: mockData });
  render(<App />);
  await waitFor(() => {
    const contactInput = screen.getByPlaceholderText(/Contact/i);
    fireEvent.change(contactInput, { target: { value: 'user@example.com' } });
    const preview = screen.getByText(/user@example.com/i);
    expect(preview).toBeInTheDocument();
  });
});

// Test 10: Handles failed load
test('React_UITestingAndResponsivenessFixes_HandlesLoadError', async () => {
  axios.get.mockRejectedValue(new Error('Fail'));
  render(<App />);
  await waitFor(() => {
    expect(screen.getByText(/Personal Portfolio CMS/i)).toBeInTheDocument();
  });
});
// Test 11: Save button calls onSave with updated local state
test('React_BuildUIComponents_EditorSaveButtonTriggersOnSaveWithUpdatedData', async () => {
  const mockOnSave = jest.fn();
  const initialData = {
    aboutSection: 'Initial About',
    projectsSection: 'Initial Projects',
    contactSection: 'Initial Contact',
  };

  render(
    <PortfolioEditor portfolio={initialData} onSave={mockOnSave} />
  );

  const aboutInput = screen.getByPlaceholderText(/About Me/i);
  fireEvent.change(aboutInput, {
    target: { value: 'New About Content' },
  });

  fireEvent.click(screen.getByText(/Save/i));

  expect(mockOnSave).toHaveBeenCalledWith({
    aboutSection: 'New About Content',
    projectsSection: 'Initial Projects',
    contactSection: 'Initial Contact',
  });
});

// Test 12: Editor updates local state when props change
test('React_BuildUIComponents_EditorUpdatesLocalStateOnPropChange', async () => {
  const { rerender } = render(
    <PortfolioEditor
      portfolio={{ aboutSection: 'Old', projectsSection: '', contactSection: '' }}
      onSave={jest.fn()}
    />
  );

  expect(screen.getByDisplayValue('Old')).toBeInTheDocument();

  // Simulate prop change
  rerender(
    <PortfolioEditor
      portfolio={{ aboutSection: 'New Updated', projectsSection: '', contactSection: '' }}
      onSave={jest.fn()}
    />
  );

  expect(screen.getByDisplayValue('New Updated')).toBeInTheDocument();
});


