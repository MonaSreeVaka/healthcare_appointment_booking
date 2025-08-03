🏥 Healthcare Appointment Booking Interface:

A responsive web application built with React.js and TypeScript that allows users to browse doctors, check availability, and book appointments.

Tools & Libraries Used:

| Tool/Library         | Purpose                                        |
| -------------------- | ---------------------------------------------- |
| React.js             | Frontend framework                             |
| TypeScript           | Static typing for safer, scalable code         |
| React Router DOM     | Routing between pages                          |
| CSS3 (Flexbox/Grid)  | Responsive styling                             |
| JSON (Static)        | Mock doctor data source                        |
| useParams & useState | React Hooks for local state and routing params |

Project Structure:

src/data/doctors.json — Static doctor info
src/pages/LandingPage.tsx — Doctor list & search
src/pages/DoctorProfile.tsx — Doctor details page
src/pages/BookAppointment.tsx — Booking form
styles/*.css — Page-specific responsive styling

Improvements:

| Improvement                            | Why It’s Helpful                       |
| -------------------------------------- | -------------------------------------- |
| Connect to a real backend              | To store appointment data persistently |
| Add form validation and error messages | To prevent invalid submissions         |
| Use calendar picker                    | For better date/time selection         |
| Send email confirmation                | To notify patients about booking       |
| Add login for doctors/patients         | To personalize and secure access       |

Challenges Faced & Solutions:

| Challenge                        |  Solution                                   |
| -------------------------------  | --------------------------------------------|
| Images not displaying from local | Used online image URLs                      |
| assets                           |                                             |
|                                  |                                             |
| Styling inconsistencies across   | Applied media queries + flexbox/Grid for    | 
| screen sizes                     | responsiveness.                             |
|                                  |                                             |
| Routing parameters not           | Used useParams() from react-router-dom      |
| accessible in profile page       |                                             | 




