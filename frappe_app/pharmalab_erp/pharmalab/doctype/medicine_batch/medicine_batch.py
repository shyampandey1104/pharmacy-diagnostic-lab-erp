try:
    from frappe.model.document import Document
except ImportError:
    class Document:
        pass


class MedicineBatch(Document):
    def validate(self):
        """Domain validation hook before saving Medicine Batch."""
        pass
