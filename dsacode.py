class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next


class LL:
    def __init__(self):
        self.head = None

    def insert_beg(self, value):
        new_node = Node(value, self.head)
        self.head = new_node

    def display(self):
        temp = self.head
        while temp is not None:
            print(temp.value, end=" -> ")
            temp = temp.next
        print("None")



ob = LL()
ob.insert_beg(20)
ob.insert_beg(35)
ob.insert_beg(40)
ob.display()
