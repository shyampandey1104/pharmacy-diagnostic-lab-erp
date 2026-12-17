try:
    from frappe.model.document import Document
except ImportError:
    class Document:
        pass


class PurchaseOrder(Document):
    def validate(self):
        """Domain validation hook before saving Purchase Order."""
        pass
