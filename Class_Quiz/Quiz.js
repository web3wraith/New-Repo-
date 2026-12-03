function getMonthName(input) {
    input = String(input).trim();
    
    let monthNum = Number(input);

    if(monthNum===1) {
        return "January";
    }else if (monthNum===2) {
        return "February";
    }else if (monthNum===3) {
        return "March";
    }else if (monthNum===4) {
        return "April";
    }else if (monthNum===5) {
        return "May";
    }else if (monthNum===6) {
        return "June";
    }else if (monthNum===7) {
        return "July";
    }else if (monthNum===8) {
        return "August";
    }else if (monthNum===9) {
        return "September";
    }else if (monthNum===10) {
        return "October";
    }else if (monthNum===11) {
        return "November";
    }else if (monthNum===12) {
        return "December";
    }else {
        return "Invalid Month"
    }
}
module.exports = getMonthName;
