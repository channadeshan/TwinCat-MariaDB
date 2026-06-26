// Keep these lines for a best effort IntelliSense in the editor.
/// <reference path="./../Packages/Beckhoff.TwinCAT.HMI.Framework.14.4.42/runtimes/native1.12-tchmi/TcHmi.d.ts" />
(function () {

    var rawName = TcHmi.Symbol.readEx('%s%PLC1.GVL.formCustomer.name%/s%');
    var rawAddress = TcHmi.Symbol.readEx('%s%PLC1.GVL.formCustomer.address%/s%');

    function sanitize(val) {
        if (typeof val !== 'string') { return ''; }
        var result = '';
        var i;
        for (i = 0; i < val.length; i++) {
            var c = val[i];
            if (c === '-' && val[i+1] === '-') { continue; }
            if (c === ';') { continue; }
            if (c === '/') { continue; }
            if (c === '*') { continue; }
            if (c === String.fromCharCode(39)) {
                result += String.fromCharCode(39) + String.fromCharCode(39);
                continue;
            }
            result += c;
        }
        return result;
    }

    function setError(msg) {
        TcHmi.Symbol.writeEx('%s%PLC1.GVL.sValidationMsg%/s%', msg);
    }

    var cleanName = sanitize(rawName);
    var cleanAddress = sanitize(rawAddress);

    if (!cleanName || cleanName.length === 0) {
        setError('Name cannot be empty');
    } else if (cleanName.length > 50) {
        setError('Name too long, max 50 characters');
    } else if (!cleanAddress || cleanAddress.length === 0) {
        setError('Address cannot be empty');
    } else if (cleanAddress.length > 100) {
        setError('Address too long, max 100 characters');
    } else {
        TcHmi.Symbol.writeEx('%s%PLC1.GVL.formCustomer.name%/s%', cleanName);
        TcHmi.Symbol.writeEx('%s%PLC1.GVL.formCustomer.address%/s%', cleanAddress);
        TcHmi.Symbol.writeEx('%s%PLC1.GVL.sValidationMsg%/s%', '');

        var bFormIsInsertMode = TcHmi.Symbol.readEx('%s%PLC1.GVL.bFormIsInsertMode%/s%');
        var popup = TcHmi.Controls.get('TcHmiPopup_1');

        if (bFormIsInsertMode === false) {
            // THEN branch — trigger update
            TcHmi.Symbol.writeEx('%s%PLC1.GVL.bTriggerUpdate%/s%', true);
            if (popup) {
                popup.close();
            }
            // close popup if needed
        } else {
            // ELSE branch — trigger insert
            TcHmi.Symbol.writeEx('%s%PLC1.GVL.bTriggerInsert%/s%', true);
            if (popup) {
                popup.close();
            }
            // close popup if needed
        }
    }
})();
