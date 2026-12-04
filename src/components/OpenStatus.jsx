import React, { useEffect, useState } from "react";
import { getOpenStatus, hoursRows } from "../utils/openStatus";

/**
 * Live "Open now · closes 11 pm" badge. Rendered in the browser only (the
 * time is different from when the site was built). `long` also lists the
 * weekly hours (studio pages).
 */
const OpenStatus = ({ hours, long = false }) => {
    const [status, setStatus] = useState(null);

    useEffect(() => {
        const update = () => setStatus(getOpenStatus(hours));
        update();
        const t = setInterval(update, 60 * 1000);
        return () => clearInterval(t);
    }, [hours]);

    if (!hours) return null;
    return (
        <div className={`openStatus ${long ? "long" : ""}`}>
            <span className={`openBadge ${status ? (status.open ? "isOpen" : "isClosed") : ""}`}>
                <span className="dot" aria-hidden="true" />
                {status ? status.label : "Opening hours"}
            </span>
            {long && (
                <table className="hoursTable">
                    <tbody>
                        {hoursRows(hours).map(([days, time]) => (
                            <tr key={days}>
                                <th scope="row">{days}</th>
                                <td>{time}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default OpenStatus;
