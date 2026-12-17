try:
    from frappe.model.document import Document
except ImportError:
    class Document:
        pass


class PosInvoice(Document):
    def validate(self):
        """Domain validation hook before saving POS Invoice."""
        pass
