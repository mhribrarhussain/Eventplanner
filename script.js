
        const eventsData = [
            {
                eventPart: "Welcome Speech",
                responsible: "Ahmed Khan",
                participants: "All Students",
                timeSlot: "9:00 AM - 9:30 AM",
                location: "Main Auditorium",
                resources: "Microphone, Podium, Projector",
                status: "not-started"
            },
            {
                eventPart: "E-Games",
                responsible: "Sara Ali",
                participants: "50 Students",
                timeSlot: "10:00 AM - 12:00 PM",
                location: "Computer Lab A",
                resources: "PCs, Gaming Peripherals, Headsets",
                status: "not-started"
            },
            {
                eventPart: "GK Competition",
                responsible: "Usman Tariq",
                participants: "30 Students",
                timeSlot: "12:30 PM - 2:00 PM",
                location: "Seminar Hall",
                resources: "Buzzers, Scoreboard, Question Cards",
                status: "ongoing"
            },
            {
                eventPart: "Talent Hunt",
                responsible: "Fatima Zahra",
                participants: "25 Students",
                timeSlot: "2:30 PM - 4:30 PM",
                location: "Main Auditorium",
                resources: "Sound System, Stage Lights, Backdrop",
                status: "not-started"
            },
            {
                eventPart: "Physical Games",
                responsible: "Hassan Raza",
                participants: "60 Students",
                timeSlot: "5:00 PM - 7:00 PM",
                location: "Sports Ground",
                resources: "Sports Equipment, First Aid Kit, Trophies",
                status: "completed"
            }
        ];

        const statusOrder = ["not-started", "ongoing", "completed"];
        const statusLabels = {
            "not-started": "Not Started",
            "ongoing": "Ongoing",
            "completed": "Completed"
        };

        function getStatusClass(status) {
            const classMap = {
                "not-started": "status-not-started",
                "ongoing": "status-ongoing",
                "completed": "status-completed"
            };
            return classMap[status] || "status-not-started";
        }

        function renderTable(data) {
            const tableBody = document.getElementById("tableBody");
            tableBody.innerHTML = "";

            if (data.length === 0) {
                tableBody.innerHTML = `
                    <tr>
                        <td colspan="7" class="no-results">No events found matching your search.</td>
                    </tr>
                `;
                return;
            }

            data.forEach((event, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${event.eventPart}</td>
                    <td>${event.responsible}</td>
                    <td>${event.participants}</td>
                    <td>${event.timeSlot}</td>
                    <td>${event.location}</td>
                    <td>${event.resources}</td>
                    <td>
                        <span 
                            class="status-cell ${getStatusClass(event.status)}" 
                            data-index="${index}"
                            onclick="cycleStatus(${index})"
                        >
                            ${statusLabels[event.status]}
                        </span>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        }

        function cycleStatus(index) {
            const currentStatus = eventsData[index].status;
            const currentIndex = statusOrder.indexOf(currentStatus);
            const nextIndex = (currentIndex + 1) % statusOrder.length;
            eventsData[index].status = statusOrder[nextIndex];
            
            const searchTerm = document.getElementById("searchInput").value.toLowerCase();
            filterAndRender(searchTerm);
        }

        function filterAndRender(searchTerm) {
            const filteredData = eventsData.filter(event => {
                const eventPart = event.eventPart.toLowerCase();
                const responsible = event.responsible.toLowerCase();
                return eventPart.includes(searchTerm) || responsible.includes(searchTerm);
            });

            const filteredWithOriginalIndex = filteredData.map(event => {
                const originalIndex = eventsData.indexOf(event);
                return { ...event, originalIndex };
            });

            renderFilteredTable(filteredWithOriginalIndex);
        }

        function renderFilteredTable(data) {
            const tableBody = document.getElementById("tableBody");
            tableBody.innerHTML = "";

            if (data.length === 0) {
                tableBody.innerHTML = `
                    <tr>
                        <td colspan="7" class="no-results">No events found matching your search.</td>
                    </tr>
                `;
                return;
            }

            data.forEach((event) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${event.eventPart}</td>
                    <td>${event.responsible}</td>
                    <td>${event.participants}</td>
                    <td>${event.timeSlot}</td>
                    <td>${event.location}</td>
                    <td>${event.resources}</td>
                    <td>
                        <span 
                            class="status-cell ${getStatusClass(event.status)}" 
                            data-index="${event.originalIndex}"
                            onclick="cycleStatus(${event.originalIndex})"
                        >
                            ${statusLabels[event.status]}
                        </span>
                    </td>
                `;
                tableBody.appendChild(row);
            });
        }

        document.getElementById("searchInput").addEventListener("input", function(e) {
            const searchTerm = e.target.value.toLowerCase();
            filterAndRender(searchTerm);
        });

        renderTable(eventsData);